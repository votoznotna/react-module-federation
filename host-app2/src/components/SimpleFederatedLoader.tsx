import React, { Suspense } from 'react';
import styled from 'styled-components';

interface SimpleFederatedLoaderProps {
  fallbackComponent: React.ComponentType<any>;
  loadingText?: string;
  children: React.ReactNode;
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

// Simple Error Boundary for React 19
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ComponentType<any> },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn('ErrorBoundary caught an error:', error, errorInfo);
    console.log(
      'Falling back to local component due to React version conflict'
    );
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback;
      return <FallbackComponent />;
    }
    return this.props.children;
  }
}

const SimpleFederatedLoader: React.FC<SimpleFederatedLoaderProps> = ({
  fallbackComponent: FallbackComponent,
  loadingText = 'Loading component...',
  children,
}) => {
  return (
    <ErrorBoundary fallback={FallbackComponent}>
      <Suspense fallback={<LoadingSpinner>{loadingText}</LoadingSpinner>}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
};

export default SimpleFederatedLoader;
