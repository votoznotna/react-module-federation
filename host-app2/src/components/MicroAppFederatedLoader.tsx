import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import microApp from '@micro-zoe/micro-app';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './FallbackComponents';

// Initialize Micro-App globally
microApp.start();

interface MicroAppFederatedLoaderProps {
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

const MicroAppContainer = styled.div`
  min-height: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  position: relative;
`;

const MicroAppFederatedLoader: React.FC<MicroAppFederatedLoaderProps> = ({
  componentName,
  loadingText = `Loading ${componentName} via Micro-App...`,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const microAppRef = useRef<any>(null);

  useEffect(() => {
    const loadComponent = async () => {
      try {
        setIsLoading(true);
        setHasError(false);
        setError(null);

        // Wait for the container to be available
        if (!containerRef.current) {
          // Retry after a short delay
          setTimeout(() => {
            if (containerRef.current) {
              loadComponent();
            } else {
              setHasError(true);
              setError('Container not found after retry');
              setIsLoading(false);
            }
          }, 100);
          return;
        }

        // Create a unique app name for this component instance
        const appName = `federated-${componentName}-${Date.now()}`;

        // Create a micro-app element
        const microAppElement = document.createElement('micro-app');
        microAppElement.setAttribute('name', appName);
        microAppElement.setAttribute('url', 'http://localhost:3001');
        microAppElement.setAttribute(
          'data',
          JSON.stringify({
            component: componentName,
            ...props,
          })
        );

        // Add the element to the container
        containerRef.current.appendChild(microAppElement);
        microAppRef.current = microAppElement;

        // Wait for the app to load
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setIsLoading(false);
        console.log(`✅ ${componentName} loaded successfully via Micro-App`);
      } catch (err) {
        console.warn(`❌ Failed to load ${componentName} via Micro-App:`, err);
        setHasError(true);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsLoading(false);
      }
    };

    // Add a small delay to ensure the container is rendered
    const timer = setTimeout(loadComponent, 50);

    // Cleanup function
    return () => {
      clearTimeout(timer);
      if (microAppRef.current && microAppRef.current.parentNode) {
        try {
          microAppRef.current.parentNode.removeChild(microAppRef.current);
        } catch (err) {
          console.warn('Error removing micro app element:', err);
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
          Failed to load {componentName} via Micro-App (Error:{' '}
          {error || 'Unknown'})
        </p>
        {FallbackComponent && <FallbackComponent {...props} />}
      </ErrorContainer>
    );
  }

  return (
    <MicroAppContainer>
      <div ref={containerRef} />
    </MicroAppContainer>
  );
};

export default MicroAppFederatedLoader;
