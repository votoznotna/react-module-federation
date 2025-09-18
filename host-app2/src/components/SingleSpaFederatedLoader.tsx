import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { registerApplication, start } from 'single-spa';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './FallbackComponents';

interface SingleSpaFederatedLoaderProps {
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

const SingleSpaContainer = styled.div`
  min-height: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  position: relative;
`;

const SingleSpaFederatedLoader: React.FC<SingleSpaFederatedLoaderProps> = ({
  componentName,
  loadingText = `Loading ${componentName} via Single-SPA...`,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<any>(null);

  useEffect(() => {
    const loadComponent = async () => {
      try {
        setIsLoading(true);
        setHasError(false);
        setError(null);

        if (!containerRef.current) {
          throw new Error('Container not found');
        }

        // Create a unique app name for this component instance
        const appName = `federated-${componentName}-${Date.now()}`;

        // Register the Single-SPA application with explicit imports
        let appLoader;
        switch (componentName) {
          case 'UserCard':
            appLoader = () => import('federatedModule/UserCard.single-spa');
            break;
          case 'WeatherWidget':
            appLoader = () =>
              import('federatedModule/WeatherWidget.single-spa');
            break;
          case 'ProductList':
            appLoader = () => import('federatedModule/ProductList.single-spa');
            break;
          default:
            throw new Error(`Unknown component: ${componentName}`);
        }

        registerApplication({
          name: appName,
          app: appLoader,
          activeWhen: () => true, // Always active
          customProps: {
            domElement: containerRef.current,
            component: componentName,
            ...props,
          },
        });

        // Start Single-SPA
        start();

        appRef.current = appName;

        // Wait for the app to load
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setIsLoading(false);
        console.log(`✅ ${componentName} loaded successfully via Single-SPA`);
      } catch (err) {
        console.warn(`❌ Failed to load ${componentName} via Single-SPA:`, err);
        setHasError(true);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsLoading(false);
      }
    };

    loadComponent();

    // Cleanup function
    return () => {
      if (appRef.current) {
        try {
          // Single-SPA doesn't have a direct unregister method, but the app will be cleaned up
          console.log(`Cleaning up Single-SPA app: ${appRef.current}`);
        } catch (err) {
          console.warn('Error cleaning up Single-SPA app:', err);
        }
      }
    };
  }, [componentName, props]);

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
          Failed to load {componentName} via Single-SPA (Error:{' '}
          {error || 'Unknown'})
        </p>
        {FallbackComponent && <FallbackComponent {...props} />}
      </ErrorContainer>
    );
  }

  return (
    <SingleSpaContainer>
      <div ref={containerRef} />
    </SingleSpaContainer>
  );
};

export default SingleSpaFederatedLoader;
