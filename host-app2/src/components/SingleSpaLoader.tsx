import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';

interface SingleSpaLoaderProps {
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

const IframeContainer = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin: 20px 0;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  background-color: #fff;
  position: relative;
`;

const Iframe = styled.iframe`
  width: 100%;
  border: none;
  display: block;
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #61dafb;
  font-size: 1.2em;
`;

const SingleSpaLoader: React.FC<SingleSpaLoaderProps> = ({
  componentName,
  fallbackComponent: FallbackComponent,
  loadingText = 'Loading component via Single-SPA...',
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Create URL with props as query parameters
  const createComponentUrl = () => {
    const baseUrl = 'http://localhost:3001/simple-spa-gateway.html';
    const params = new URLSearchParams();

    // Add props as query parameters
    Object.entries(props).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });

    // Add component name
    params.append('component', componentName);

    return `${baseUrl}?${params.toString()}`;
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  // Listen for messages from the iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'http://localhost:3001') return;

      if (event.data.type === 'single-spa-error') {
        console.warn('Single-SPA error from iframe:', event.data.error);
        setHasError(true);
        setIsLoading(false);
      } else if (event.data.type === 'single-spa-success') {
        console.log(
          'Single-SPA component loaded successfully:',
          event.data.component
        );
        setIsLoading(false);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  if (hasError) {
    return <FallbackComponent {...props} />;
  }

  return (
    <IframeContainer>
      {isLoading && <LoadingOverlay>{loadingText}</LoadingOverlay>}
      <Iframe
        ref={iframeRef}
        src={createComponentUrl()}
        title={`${componentName} via Single-SPA`}
        height={300}
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        sandbox='allow-scripts allow-same-origin allow-forms'
      />
    </IframeContainer>
  );
};

export default SingleSpaLoader;
