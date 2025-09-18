import React, { Suspense, useState, useEffect } from 'react';
import styled from 'styled-components';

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

const ErrorBoundary: React.FC<{
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({
  children,
  fallback = (
    <div style={{ color: '#e74c3c', textAlign: 'center', padding: '20px' }}>
      Failed to load component
    </div>
  ),
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = () => setHasError(true);
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

interface VersionAgnosticWrapperProps {
  children: React.ReactNode;
  loadingText?: string;
}

const VersionAgnosticWrapper: React.FC<VersionAgnosticWrapperProps> = ({
  children,
  loadingText = 'Loading component...',
}) => {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner>{loadingText}</LoadingSpinner>}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
};

export default VersionAgnosticWrapper;
