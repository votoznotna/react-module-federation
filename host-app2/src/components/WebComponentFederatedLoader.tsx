import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './FallbackComponents';

interface WebComponentFederatedLoaderProps {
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

const WebComponentContainer = styled.div`
  min-height: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  position: relative;
`;

// Custom Web Component class
class FederatedComponent extends HTMLElement {
  private shadowRoot: ShadowRoot;
  private iframe: HTMLIFrameElement | null = null;
  private componentName: string = '';
  private props: any = {};

  constructor() {
    super();
    this.shadowRoot = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['component-name', 'props'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (name === 'component-name') {
      this.componentName = newValue;
    } else if (name === 'props') {
      this.props = JSON.parse(newValue || '{}');
    }
    this.render();
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    if (this.iframe) {
      this.iframe.remove();
    }
  }

  private render() {
    if (!this.componentName) return;

    // Clear previous content
    this.shadowRoot.innerHTML = '';

    // Create iframe for complete isolation
    this.iframe = document.createElement('iframe');
    this.iframe.src = `http://localhost:3001?component=${this.componentName}`;
    this.iframe.style.width = '100%';
    this.iframe.style.height = '400px';
    this.iframe.style.border = 'none';
    this.iframe.style.borderRadius = '8px';

    // Add sandbox for security and isolation
    this.iframe.sandbox.add(
      'allow-scripts',
      'allow-same-origin',
      'allow-forms'
    );

    this.shadowRoot.appendChild(this.iframe);
  }
}

// Register the custom element
if (!customElements.get('federated-component')) {
  customElements.define('federated-component', FederatedComponent);
}

const WebComponentFederatedLoader: React.FC<
  WebComponentFederatedLoaderProps
> = ({
  componentName,
  loadingText = `Loading ${componentName} via Web Component...`,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadComponent = () => {
      try {
        setIsLoading(true);
        setHasError(false);
        setError(null);

        if (!containerRef.current) {
          throw new Error('Container not found');
        }

        // Create the custom web component
        const webComponent = document.createElement('federated-component');
        webComponent.setAttribute('component-name', componentName);
        webComponent.setAttribute('props', JSON.stringify(props));

        // Clear container and add web component
        containerRef.current.innerHTML = '';
        containerRef.current.appendChild(webComponent);

        // Simulate loading time
        setTimeout(() => {
          setIsLoading(false);
          console.log(
            `✅ ${componentName} loaded successfully via Web Component`
          );
        }, 1000);
      } catch (err) {
        console.warn(
          `❌ Failed to load ${componentName} via Web Component:`,
          err
        );
        setHasError(true);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsLoading(false);
      }
    };

    // Add a small delay to ensure the container is rendered
    const timer = setTimeout(loadComponent, 50);

    return () => {
      clearTimeout(timer);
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
          Failed to load {componentName} via Web Component (Error:{' '}
          {error || 'Unknown'})
        </p>
        {FallbackComponent && <FallbackComponent {...props} />}
      </ErrorContainer>
    );
  }

  return (
    <WebComponentContainer>
      <div ref={containerRef} />
    </WebComponentContainer>
  );
};

export default WebComponentFederatedLoader;
