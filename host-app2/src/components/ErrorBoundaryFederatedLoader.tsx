import React, { Component, ErrorInfo, ReactNode } from 'react';
import styled from 'styled-components';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './FallbackComponents';

interface ErrorBoundaryFederatedLoaderProps {
  componentName: string;
  loadingText?: string;
  [key: string]: any;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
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

class ErrorBoundaryFederatedLoader extends Component<
  ErrorBoundaryFederatedLoaderProps,
  ErrorBoundaryState
> {
  private LazyComponent: React.LazyExoticComponent<
    React.ComponentType<any>
  > | null = null;
  private isLoading: boolean = true;

  constructor(props: ErrorBoundaryFederatedLoaderProps) {
    super(props);
    this.state = { hasError: false };
    this.loadComponent();
  }

  private loadComponent = async () => {
    try {
      this.isLoading = true;

      // Create dynamic import based on component name
      let importPromise;
      switch (this.props.componentName) {
        case 'UserCard':
          importPromise = import('federatedModule/UserCard');
          break;
        case 'WeatherWidget':
          importPromise = import('federatedModule/WeatherWidget');
          break;
        case 'ProductList':
          importPromise = import('federatedModule/ProductList');
          break;
        default:
          throw new Error(`Unknown component: ${this.props.componentName}`);
      }

      // Create lazy component
      this.LazyComponent = React.lazy(importPromise);
      this.isLoading = false;

      // Force re-render
      this.forceUpdate();

      console.log(
        `✅ ${this.props.componentName} loaded successfully via Error Boundary`
      );
    } catch (error) {
      console.warn(
        `❌ Failed to load ${this.props.componentName} via Error Boundary:`,
        error
      );
      this.setState({
        hasError: true,
        error: error instanceof Error ? error : new Error('Unknown error'),
      });
      this.isLoading = false;
    }
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    console.warn('ErrorBoundary caught an error:', error);
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('ErrorBoundary caught an error:', error, errorInfo);
    console.warn(
      'Falling back to local component due to React version conflict'
    );
  }

  render(): ReactNode {
    const {
      componentName,
      loadingText = `Loading ${componentName} via Error Boundary...`,
      ...props
    } = this.props;

    if (this.isLoading) {
      return <LoadingSpinner>{loadingText}</LoadingSpinner>;
    }

    if (this.state.hasError) {
      const FallbackComponent =
        componentName === 'UserCard'
          ? FallbackUserCard
          : componentName === 'WeatherWidget'
          ? FallbackWeatherWidget
          : componentName === 'ProductList'
          ? FallbackProductList
          : null;

      return (
        <ComponentContainer>
          <ErrorContainer>
            <p>⚠️ React version conflict detected - using fallback component</p>
            <p style={{ fontSize: '0.9em', opacity: 0.8 }}>
              Error: {this.state.error?.message || 'Unknown'}
            </p>
          </ErrorContainer>
          {FallbackComponent && <FallbackComponent {...props} />}
        </ComponentContainer>
      );
    }

    if (!this.LazyComponent) {
      return <LoadingSpinner>{loadingText}</LoadingSpinner>;
    }

    return (
      <ComponentContainer>
        <React.Suspense
          fallback={<LoadingSpinner>{loadingText}</LoadingSpinner>}
        >
          <this.LazyComponent {...props} />
        </React.Suspense>
      </ComponentContainer>
    );
  }
}

export default ErrorBoundaryFederatedLoader;
