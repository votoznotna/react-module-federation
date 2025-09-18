import React from 'react';
import { createBridgeComponent } from '@module-federation/bridge-react';
import UserCardComponent from './components/UserCard';
import WeatherWidgetComponent from './components/WeatherWidget';
import ProductListComponent from './components/ProductList';

// Create bridge components that isolate React versions
const BridgedUserCard = createBridgeComponent({
  rootComponent: UserCardComponent,
});

const BridgedWeatherWidget = createBridgeComponent({
  rootComponent: WeatherWidgetComponent,
});

const BridgedProductList = createBridgeComponent({
  rootComponent: ProductListComponent,
});

// Export individual bridge components
export const UserCard = BridgedUserCard;
export const WeatherWidget = BridgedWeatherWidget;
export const ProductList = BridgedProductList;

// Export the bridge components as the default exports
export default {
  UserCard: BridgedUserCard,
  WeatherWidget: BridgedWeatherWidget,
  ProductList: BridgedProductList,
};
