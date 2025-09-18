import React, { useState } from 'react';
import styled from 'styled-components';
import WebComponentFederatedLoader from './components/WebComponentFederatedLoader';
import {
  FallbackUserCard,
  FallbackWeatherWidget,
  FallbackProductList,
} from './components/FallbackComponents';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 40px;
  color: white;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 20px;
`;

const VersionInfo = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 10px 20px;
  border-radius: 20px;
  display: inline-block;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  align-items: start;
`;

const ComponentCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }
`;

const ComponentTitle = styled.h2`
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
  text-align: center;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
`;

const ToggleButton = styled.button`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  margin: 10px 5px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Controls = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const AppWebComponent: React.FC = () => {
  const [showUserCard, setShowUserCard] = useState(true);
  const [showWeatherWidget, setShowWeatherWidget] = useState(true);
  const [showProductList, setShowProductList] = useState(true);

  return (
    <AppContainer>
      <Header>
        <Title>🚀 React 19 Host App</Title>
        <Subtitle>
          Consuming React 18 Federated Components via Web Components
        </Subtitle>
        <VersionInfo>
          <strong>Host:</strong> React 19 | <strong>Federated:</strong> React 18
          | <strong>Method:</strong> Web Components + Shadow DOM
        </VersionInfo>
      </Header>

      <Controls>
        <ToggleButton onClick={() => setShowUserCard(!showUserCard)}>
          {showUserCard ? 'Hide' : 'Show'} User Card
        </ToggleButton>
        <ToggleButton onClick={() => setShowWeatherWidget(!showWeatherWidget)}>
          {showWeatherWidget ? 'Hide' : 'Show'} Weather Widget
        </ToggleButton>
        <ToggleButton onClick={() => setShowProductList(!showProductList)}>
          {showProductList ? 'Hide' : 'Show'} Product List
        </ToggleButton>
      </Controls>

      <Content>
        {showUserCard && (
          <ComponentCard>
            <ComponentTitle>👤 User Card (Web Component)</ComponentTitle>
            <WebComponentFederatedLoader
              componentName='UserCard'
              fallbackComponent={FallbackUserCard}
              loadingText='Loading User Card via Web Component...'
            />
          </ComponentCard>
        )}

        {showWeatherWidget && (
          <ComponentCard>
            <ComponentTitle>🌤️ Weather Widget (Web Component)</ComponentTitle>
            <WebComponentFederatedLoader
              componentName='WeatherWidget'
              fallbackComponent={FallbackWeatherWidget}
              loadingText='Loading Weather Widget via Web Component...'
            />
          </ComponentCard>
        )}

        {showProductList && (
          <ComponentCard>
            <ComponentTitle>🛍️ Product List (Web Component)</ComponentTitle>
            <WebComponentFederatedLoader
              componentName='ProductList'
              fallbackComponent={FallbackProductList}
              loadingText='Loading Product List via Web Component...'
            />
          </ComponentCard>
        )}
      </Content>
    </AppContainer>
  );
};

export default AppWebComponent;
