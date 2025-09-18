import React from 'react';
import { createRoot } from 'react-dom/client';
import UserCard from './components/UserCard';
import WeatherWidget from './components/WeatherWidget';
import ProductList from './components/ProductList';

// Qiankun lifecycle functions
let root: any = null;

export async function bootstrap() {
  console.log('Qiankun: Bootstrap');
}

export async function mount(props: any) {
  console.log('Qiankun: Mount', props);

  const { component, container, ...componentProps } = props;

  if (!container) {
    throw new Error('Container not provided');
  }

  // Get the component to render
  let ComponentToRender: React.ComponentType<any>;

  switch (component) {
    case 'UserCard':
      ComponentToRender = UserCard;
      break;
    case 'WeatherWidget':
      ComponentToRender = WeatherWidget;
      break;
    case 'ProductList':
      ComponentToRender = ProductList;
      break;
    default:
      throw new Error(`Unknown component: ${component}`);
  }

  // Create React root and render
  root = createRoot(container);
  root.render(
    <React.StrictMode>
      <ComponentToRender {...componentProps} />
    </React.StrictMode>
  );
}

export async function unmount() {
  console.log('Qiankun: Unmount');

  if (root) {
    root.unmount();
    root = null;
  }
}
