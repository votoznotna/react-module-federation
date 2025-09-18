import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './FallbackComponents';

interface DynamicScriptLoaderProps {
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

const ComponentContainer = styled.div`
  min-height: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  position: relative;
`;

// Global function to load remote modules dynamically
declare global {
  interface Window {
    __webpack_require__: any;
    __webpack_init_sharing__: any;
    __webpack_share_scopes__: any;
  }
}

const DynamicScriptLoader: React.FC<DynamicScriptLoaderProps> = ({
  componentName,
  loadingText = `Loading ${componentName} via Dynamic Script...`,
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

        // Load the remote entry script dynamically
        const remoteEntryUrl = 'http://localhost:3001/remoteEntry.js';

        // Check if script is already loaded
        let script = document.querySelector(
          `script[src="${remoteEntryUrl}"]`
        ) as HTMLScriptElement;

        if (!script) {
          script = document.createElement('script');
          script.src = remoteEntryUrl;
          script.type = 'text/javascript';
          script.async = true;

          // Wait for script to load
          await new Promise((resolve, reject) => {
            script!.onload = resolve;
            script!.onerror = reject;
            document.head.appendChild(script!);
          });
        }

        // Wait for webpack to be ready
        await new Promise((resolve) => setTimeout(resolve, 100));

        // Initialize webpack sharing
        if (window.__webpack_init_sharing__) {
          await window.__webpack_init_sharing__('default');
        }

        // Get the remote module
        const container = window.__webpack_require__
          ? window.__webpack_require__.cache[remoteEntryUrl]
          : null;

        if (!container) {
          throw new Error('Remote container not found');
        }

        // Initialize the container
        if (container.init && !container.initiated) {
          await container.init(window.__webpack_share_scopes__.default);
        }

        // Get the component factory
        const factory = container.get(`./${componentName}`);
        if (!factory) {
          throw new Error(`Component ${componentName} not found in remote`);
        }

        // Create the component
        const module = factory();
        const ComponentToRender = module.default || module;

        if (!ComponentToRender) {
          throw new Error(
            `Component ${componentName} is not properly exported`
          );
        }

        setComponent(() => ComponentToRender);
        setIsLoading(false);
        console.log(
          `✅ ${componentName} loaded successfully via Dynamic Script`
        );
      } catch (err) {
        console.warn(
          `❌ Failed to load ${componentName} via Dynamic Script:`,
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
          Failed to load {componentName} via Dynamic Script (Error:{' '}
          {error || 'Unknown'})
        </p>
        {FallbackComponent && <FallbackComponent {...props} />}
      </ErrorContainer>
    );
  }

  return (
    <ComponentContainer>
      {Component && <Component {...props} />}
    </ComponentContainer>
  );
};

export default DynamicScriptLoader;
