import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { createLazyComponent } from '@module-federation/bridge-react';
import { getInstance, init } from '@module-federation/runtime';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './FallbackComponents';

interface BridgeFederatedLoaderProps {
  componentName: string;
  loadingText?: string;
  [key: string]: any; // For props to pass to the component
}

const LoadingSpinner = styled.div`
  padding: 20px;
  text-align: center;
  color: #61dafb;
  font-size: 1.2em;
`;

const ErrorContainer = styled.div`
  padding: 20px;
  border: 1px dashed #e74c3c;
  border-radius: 8px;
  background-color: #fdeded;
  color: #c0392b;
  text-align: center;
  margin: 10px 0;
`;

const BridgeFederatedLoader: React.FC<BridgeFederatedLoaderProps> = ({
  componentName,
  loadingText = `Loading ${componentName} via React Bridge...`,
  ...props
}) => {
  const [Component, setComponent] = useState<React.ComponentType<any> | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadComponent = async () => {
      try {
        setIsLoading(true);
        setHasError(false);
        setError(null);

        // Initialize the module federation runtime if not already done
        const instance =
          getInstance() ||
          init({
            name: 'hostApp2',
            remotes: [
              {
                name: 'federatedModule',
                entry: 'http://localhost:3001/remoteEntry.js',
              },
            ],
          });

        // Create lazy component using the new API
        const LazyComponent = createLazyComponent({
          loader: () => import(`federatedModule/bridge`),
          instance,
          loading: <LoadingSpinner>{loadingText}</LoadingSpinner>,
          fallback: ({ error }: { error: Error }) => {
            const FallbackComponent =
              componentName === 'UserCard'
                ? FallbackUserCard
                : componentName === 'WeatherWidget'
                ? FallbackWeatherWidget
                : componentName === 'ProductList'
                ? FallbackProductList
                : null;

            return FallbackComponent ? (
              <FallbackComponent {...props} />
            ) : (
              <div>Error: {error.message}</div>
            );
          },
          export: componentName, // Export the specific component from the bridge
        });

        setComponent(() => LazyComponent);
        setIsLoading(false);

        console.log(`✅ ${componentName} loaded successfully via React Bridge`);
      } catch (err) {
        console.warn(
          `❌ Failed to load ${componentName} via React Bridge:`,
          err
        );
        setHasError(true);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsLoading(false);
      }
    };

    loadComponent();
  }, [componentName, loadingText, props]);

  if (isLoading) {
    return <LoadingSpinner>{loadingText}</LoadingSpinner>;
  }

  if (hasError) {
    const FallbackComponent =
      componentName === 'UserCard'
        ? FallbackUserCard
        : componentName === 'WeatherWidget'
        ? FallbackWeatherWidget
        : componentName === 'ProductList'
        ? FallbackProductList
        : null;

    return (
      <ErrorContainer>
        <p>
          Failed to load {componentName} via React Bridge (Error:{' '}
          {error || 'Unknown'})
        </p>
        {FallbackComponent && <FallbackComponent {...props} />}
      </ErrorContainer>
    );
  }

  return Component ? <Component {...props} /> : null;
};

export default BridgeFederatedLoader;
