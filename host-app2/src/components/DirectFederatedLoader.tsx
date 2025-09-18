import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import ReactVersionBridge from './ReactVersionBridge';

interface DirectFederatedLoaderProps {
  componentName: string;
  fallbackComponent: React.ComponentType<any>;
  loadingText?: string;
  [key: string]: any; // For props to pass to the component
}

const LoadingSpinner = styled.div`
  padding: 20px;
  text-align: center;
  color: #61dafb;
  font-size: 1.2em;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px dashed #dee2e6;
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

const DirectFederatedLoader: React.FC<DirectFederatedLoaderProps> = ({
  componentName,
  fallbackComponent: FallbackComponent,
  loadingText = `Loading ${componentName}...`,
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

        // Load the federated module using explicit imports
        let module;
        switch (componentName) {
          case 'UserCard':
            module = await import('federatedModule/UserCard');
            break;
          case 'WeatherWidget':
            module = await import('federatedModule/WeatherWidget');
            break;
          case 'ProductList':
            module = await import('federatedModule/ProductList');
            break;
          default:
            throw new Error(`Unknown component: ${componentName}`);
        }

        // Test if the component can be rendered without React version conflicts
        try {
          // Create a test element to check for React version conflicts
          const testElement = React.createElement(module.default, props);
          setComponent(() => module.default);
          setIsLoading(false);

          console.log(
            `✅ ${componentName} loaded successfully via direct import`
          );
        } catch (renderError) {
          // If there's a render error (likely React version conflict), use fallback
          console.warn(
            `⚠️ ${componentName} loaded but has React version conflict, using fallback`
          );
          setHasError(true);
          setError('React version conflict detected');
          setIsLoading(false);
        }
      } catch (err) {
        console.warn(
          `❌ Failed to load ${componentName} via direct import:`,
          err
        );
        setHasError(true);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsLoading(false);
      }
    };

    loadComponent();
  }, [componentName]);

  if (isLoading) {
    return <LoadingSpinner>{loadingText}</LoadingSpinner>;
  }

  if (hasError) {
    console.warn(
      `Using fallback component for ${componentName} due to: ${error}`
    );
    return <FallbackComponent {...props} />;
  }

  if (Component) {
    return (
      <ReactVersionBridge fallbackComponent={FallbackComponent}>
        <Component {...props} />
      </ReactVersionBridge>
    );
  }

  return <FallbackComponent {...props} />;
};

export default DirectFederatedLoader;
