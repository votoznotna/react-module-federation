import React from 'react';
import { createRoot } from 'react-dom/client';
import UserCard from './components/UserCard';
import WeatherWidget from './components/WeatherWidget';
import ProductList from './components/ProductList';

// Micro-App lifecycle functions
let root: any = null;

// Get component from URL parameters
const urlParams = new URLSearchParams(window.location.search);
const component = urlParams.get('component');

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
    ComponentToRender = () => (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Micro-App Component</h2>
        <p>Component: {component || 'Not specified'}</p>
        <p>Available components: UserCard, WeatherWidget, ProductList</p>
      </div>
    );
}

// Render the component
const container = document.getElementById('root');
if (container) {
  root = createRoot(container);
  root.render(
    <React.StrictMode>
      <ComponentToRender />
    </React.StrictMode>
  );
} else {
  console.error('Root container not found');
}
