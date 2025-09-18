import React from 'react';
import styled from 'styled-components';

interface IframeFederatedLoaderProps {
  componentName: string;
  fallbackComponent: React.ComponentType<any>;
  height?: number;
  [key: string]: any; // For props to pass to the component
}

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

class IframeFederatedLoader extends React.Component<
  IframeFederatedLoaderProps,
  { isLoading: boolean; hasError: boolean }
> {
  constructor(props: IframeFederatedLoaderProps) {
    super(props);
    this.state = {
      isLoading: true,
      hasError: false,
    };
  }

  componentDidMount() {
    // Simulate loading completion
    const timer = setTimeout(() => {
      this.setState({ isLoading: false });
    }, 100);

    return () => clearTimeout(timer);
  }

  createComponentUrl = () => {
    const baseUrl = 'http://localhost:3001';
    const params = new URLSearchParams();

    // Add props as query parameters
    Object.entries(this.props).forEach(([key, value]) => {
      if (
        key !== 'componentName' &&
        key !== 'fallbackComponent' &&
        key !== 'height' &&
        value !== undefined &&
        value !== null
      ) {
        params.append(key, String(value));
      }
    });

    // Add component name
    params.append('component', this.props.componentName);

    return `${baseUrl}?${params.toString()}`;
  };

  handleIframeLoad = () => {
    this.setState({ isLoading: false });
  };

  handleIframeError = () => {
    this.setState({ hasError: true, isLoading: false });
  };

  render() {
    const { fallbackComponent: FallbackComponent, height = 300 } = this.props;
    const { isLoading, hasError } = this.state;

    if (hasError && FallbackComponent) {
      return React.createElement(FallbackComponent, this.props);
    }

    return React.createElement(
      IframeContainer,
      null,
      isLoading &&
        React.createElement(
          LoadingOverlay,
          null,
          `Loading ${this.props.componentName} in isolated iframe...`
        ),
      React.createElement(Iframe, {
        src: this.createComponentUrl(),
        title: `${this.props.componentName} Component`,
        height: height,
        onLoad: this.handleIframeLoad,
        onError: this.handleIframeError,
        sandbox: 'allow-scripts allow-same-origin allow-forms',
      })
    );
  }
}

export default IframeFederatedLoader;
