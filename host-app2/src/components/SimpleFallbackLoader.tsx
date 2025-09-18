import React from 'react';
import styled from 'styled-components';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './FallbackComponents';

interface SimpleFallbackLoaderProps {
  componentName: string;
  [key: string]: any;
}

const ComponentContainer = styled.div`
  min-height: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  position: relative;
`;

const InfoBanner = styled.div`
  background: linear-gradient(45deg, #ff6b6b, #ffa500);
  color: white;
  padding: 10px 15px;
  text-align: center;
  font-size: 0.9em;
  font-weight: 600;
  border-radius: 8px 8px 0 0;
`;

const SimpleFallbackLoader: React.FC<SimpleFallbackLoaderProps> = ({
  componentName,
  ...props
}) => {
  const FallbackComponent =
    componentName === 'UserCard'
      ? FallbackUserCard
      : componentName === 'WeatherWidget'
      ? FallbackWeatherWidget
      : componentName === 'ProductList'
      ? FallbackProductList
      : null;

  if (!FallbackComponent) {
    return (
      <ComponentContainer>
        <InfoBanner>❌ Unknown component: {componentName}</InfoBanner>
        <div style={{ padding: '20px', textAlign: 'center' }}>
          Component not found
        </div>
      </ComponentContainer>
    );
  }

  return (
    <ComponentContainer>
      <InfoBanner>
        🔄 Using React 19 compatible fallback for {componentName}
      </InfoBanner>
      <FallbackComponent {...props} />
    </ComponentContainer>
  );
};

export default SimpleFallbackLoader;
