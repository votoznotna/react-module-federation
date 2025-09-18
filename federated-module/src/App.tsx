import React from 'react';
import styled from 'styled-components';
import UserCard from './components/UserCard';
import ProductList from './components/ProductList';
import WeatherWidget from './components/WeatherWidget';

const AppContainer = styled.div`
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const Subtitle = styled.p`
  color: #666;
  margin: 0;
  font-size: 16px;
`;

const ComponentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const ComponentSection = styled.section`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  color: #333;
  margin-bottom: 20px;
  text-align: center;
  font-size: 20px;
`;

const App: React.FC = () => {
  return (
    <AppContainer>
      <Header>
        <Title>Federated Module - React 18</Title>
        <Subtitle>Shareable components with 3rd party API integration</Subtitle>
      </Header>

      <ComponentsGrid>
        <ComponentSection>
          <SectionTitle>User Card Component</SectionTitle>
          <UserCard userId={1} />
        </ComponentSection>

        <ComponentSection>
          <SectionTitle>Weather Widget</SectionTitle>
          <WeatherWidget city='New York' units='metric' />
        </ComponentSection>

        <ComponentSection style={{ gridColumn: '1 / -1' }}>
          <SectionTitle>Product List</SectionTitle>
          <ProductList limit={4} category='electronics' />
        </ComponentSection>
      </ComponentsGrid>
    </AppContainer>
  );
};

export default App;
