import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';

const IframeContainer = styled.div`
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 0;
  margin: 8px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Iframe = styled.iframe`
  width: 100%;
  border: none;
  display: block;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #666;
  font-size: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px dashed #dee2e6;
`;

interface IframeMicrofrontendProps {
  src: string;
  title: string;
  height?: number;
  onLoad?: () => void;
  onError?: () => void;
}

const IframeMicrofrontend: React.FC<IframeMicrofrontendProps> = ({
  src,
  title,
  height = 300,
  onLoad,
  onError,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      setIsLoading(false);
      onLoad?.();
    };

    const handleError = () => {
      setIsLoading(false);
      setHasError(true);
      onError?.();
    };

    iframe.addEventListener('load', handleLoad);
    iframe.addEventListener('error', handleError);

    return () => {
      iframe.removeEventListener('load', handleLoad);
      iframe.removeEventListener('error', handleError);
    };
  }, [onLoad, onError]);

  if (hasError) {
    return (
      <IframeContainer>
        <div style={{ padding: '20px', textAlign: 'center', color: '#e74c3c' }}>
          Failed to load microfrontend: {title}
        </div>
      </IframeContainer>
    );
  }

  return (
    <IframeContainer>
      {isLoading && <LoadingSpinner>Loading {title}...</LoadingSpinner>}
      <Iframe
        ref={iframeRef}
        src={src}
        title={title}
        height={height}
        style={{ display: isLoading ? 'none' : 'block' }}
        sandbox='allow-scripts allow-same-origin allow-forms'
      />
    </IframeContainer>
  );
};

export default IframeMicrofrontend;
