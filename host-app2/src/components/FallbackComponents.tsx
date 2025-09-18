import React from 'react';
import styled from 'styled-components';

const FallbackContainer = styled.div`
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  margin: 8px;
  background: #f8f9fa;
  text-align: center;
  color: #666;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const FallbackTitle = styled.h3`
  margin: 0 0 12px 0;
  color: #333;
  font-size: 18px;
`;

const FallbackMessage = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.4;
`;

const FallbackUserCard: React.FC<{ userId?: number }> = ({ userId = 1 }) => {
  console.log('🔄 Using FallbackUserCard due to React version conflict');
  return (
    <FallbackContainer>
      <FallbackTitle>User Card (Fallback)</FallbackTitle>
      <FallbackMessage>
        This is a fallback component for User {userId}.<br />
        The React 18 federated component couldn't load due to version
        compatibility.
      </FallbackMessage>
    </FallbackContainer>
  );
};

const FallbackWeatherWidget: React.FC<{ city?: string }> = ({
  city = 'London',
}) => {
  console.log('🔄 Using FallbackWeatherWidget due to React version conflict');
  return (
    <FallbackContainer>
      <FallbackTitle>Weather Widget (Fallback)</FallbackTitle>
      <FallbackMessage>
        Weather for {city}: 22°C, Partly Cloudy
        <br />
        This is a fallback component due to React version compatibility.
      </FallbackMessage>
    </FallbackContainer>
  );
};

const FallbackProductList: React.FC<{ category?: string }> = ({
  category = 'electronics',
}) => {
  console.log('🔄 Using FallbackProductList due to React version conflict');
  return (
    <FallbackContainer>
      <FallbackTitle>Product List (Fallback)</FallbackTitle>
      <FallbackMessage>
        Showing {category} products:
        <br />
        • Sample Product 1 - $29.99
        <br />
        • Sample Product 2 - $49.99
        <br />
        • Sample Product 3 - $19.99
        <br />
        <br />
        This is a fallback component due to React version compatibility.
      </FallbackMessage>
    </FallbackContainer>
  );
};

export { FallbackUserCard, FallbackWeatherWidget, FallbackProductList };
