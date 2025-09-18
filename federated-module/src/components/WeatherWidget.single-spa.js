import React from 'react';
import ReactDOM from 'react-dom/client';
import singleSpaReact from 'single-spa-react';
import WeatherWidget from './WeatherWidget';

// Create Single-SPA React lifecycle
const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: WeatherWidget,
  errorBoundary(err, info, props) {
    console.warn('WeatherWidget Single-SPA Error Boundary:', err, info, props);
    return React.createElement(
      'div',
      {
        style: {
          padding: '20px',
          border: '1px dashed #e74c3c',
          borderRadius: '8px',
          backgroundColor: '#fdeded',
          color: '#c0392b',
          textAlign: 'center',
          margin: '10px 0',
        },
      },
      'WeatherWidget failed to load due to React version conflict'
    );
  },
});

// Export Single-SPA lifecycle functions
export const { bootstrap, mount, unmount } = lifecycles;
