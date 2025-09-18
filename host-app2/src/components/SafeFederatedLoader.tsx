import React, { useState, useEffect, Suspense } from 'react';
import styled from 'styled-components';

interface SafeFederatedLoaderProps {
  moduleName: string;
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

const SafeFederatedLoader: React.FC<SafeFederatedLoaderProps> = ({
  moduleName,
  componentName,
  fallbackComponent: FallbackComponent,
  loadingText = 'Loading component...',
  ...props
}) => {
  const [Component, setComponent] = useState<React.ComponentType<any> | null>(
    null
  );
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadComponent = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        // Create a dynamic import with error handling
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

        if (isMounted) {
          setComponent(() => module.default);
          setIsLoading(false);
        }
      } catch (error) {
        console.warn(
          `Failed to load federated component ${componentName}:`,
          error
        );

        if (isMounted) {
          setHasError(true);
          setIsLoading(false);
        }
      }
    };

    loadComponent();

    return () => {
      isMounted = false;
    };
  }, [componentName]);

  // Global error handler for React version conflicts
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      // Check for specific React version mismatch errors
      if (
        event.error?.message?.includes('ReactCurrentDispatcher') ||
        event.error?.message?.includes('Invalid hook call') ||
        event.error?.message?.includes('Cannot read properties of undefined')
      ) {
        console.warn(
          'React version conflict detected, falling back to local component'
        );
        setHasError(true);
        event.preventDefault(); // Prevent default error logging
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (
        event.reason?.message?.includes('ReactCurrentDispatcher') ||
        event.reason?.message?.includes('Invalid hook call')
      ) {
        console.warn(
          'React version conflict in promise, falling back to local component'
        );
        setHasError(true);
        event.preventDefault();
      }
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener(
        'unhandledrejection',
        handleUnhandledRejection
      );
    };
  }, []);

  if (isLoading) {
    return <LoadingSpinner>{loadingText}</LoadingSpinner>;
  }

  if (hasError || !Component) {
    return <FallbackComponent {...props} />;
  }

  return (
    <Suspense fallback={<LoadingSpinner>{loadingText}</LoadingSpinner>}>
      <Component {...props} />
    </Suspense>
  );
};

export default SafeFederatedLoader;
