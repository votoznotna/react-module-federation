import { registerApplication, start } from 'single-spa';

// Register each component as a separate Single-SPA application
registerApplication({
  name: 'user-card',
  app: () => import('./components/UserCard.single-spa'),
  activeWhen: (location) => location.search.includes('component=UserCard'),
  customProps: {
    domElement: document.getElementById('user-card-container'),
  },
});

registerApplication({
  name: 'weather-widget',
  app: () => import('./components/WeatherWidget.single-spa'),
  activeWhen: (location) => location.search.includes('component=WeatherWidget'),
  customProps: {
    domElement: document.getElementById('weather-widget-container'),
  },
});

registerApplication({
  name: 'product-list',
  app: () => import('./components/ProductList.single-spa'),
  activeWhen: (location) => location.search.includes('component=ProductList'),
  customProps: {
    domElement: document.getElementById('product-list-container'),
  },
});

// Start Single-SPA
start();
