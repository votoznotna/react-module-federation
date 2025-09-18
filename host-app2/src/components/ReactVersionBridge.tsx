import React, { Suspense } from 'react';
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

interface ReactVersionBridgeProps {
  children: React.ReactNode;
  loadingText?: string;
  fallbackComponent?: React.ComponentType<any>;
}

// Simple Error Boundary for React 19
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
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

  componentDidCatch(error: Error, errorInfo: any) {
    console.warn('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ||
        React.createElement(
          'div',
          { style: { color: '#e74c3c', textAlign: 'center', padding: '20px' } },
          'Failed to load component - React version compatibility issue'
        )
      );
    }

    return this.props.children;
  }
}

const ReactVersionBridge = ({
  children,
  loadingText = 'Loading component...',
  fallbackComponent: FallbackComponent,
}: ReactVersionBridgeProps) => {
  return (
    <ErrorBoundary
      fallback={FallbackComponent ? <FallbackComponent /> : undefined}
    >
      <Suspense fallback={<LoadingSpinner>{loadingText}</LoadingSpinner>}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
};

export default ReactVersionBridge;
