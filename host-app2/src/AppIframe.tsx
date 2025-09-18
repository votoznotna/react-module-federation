import React, { useState } from 'react';
import styled from 'styled-components';
import IframeMicrofrontend from './components/IframeMicrofrontend';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%);
  padding: 20px;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 40px;
  color: white;
`;

const Title = styled.h1`
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 2.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 1.2rem;
  opacity: 0.9;
`;

const VersionInfo = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px;
  margin: 20px auto;
  max-width: 600px;
  text-align: center;
  backdrop-filter: blur(10px);
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

const ControlGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

const Label = styled.label`
  color: white;
  font-weight: 500;
  font-size: 14px;
`;

const Select = styled.select`
  padding: 8px 12px;
  border-radius: 6px;
  border: none;
  background: white;
  font-size: 14px;
  min-width: 120px;
`;

const ComponentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
`;

const ComponentSection = styled.section`
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
`;

const SectionTitle = styled.h2`
  color: #333;
  margin-bottom: 20px;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 600;
`;

const AppIframe: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('London');
  const [selectedCategory, setSelectedCategory] = useState('electronics');
  const [selectedUserId, setSelectedUserId] = useState(1);

  const cities = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney'];
  const categories = [
    'electronics',
    'jewelery',
    "men's clothing",
    "women's clothing",
  ];
  const userIds = [1, 2, 3, 4, 5];

  // Create URLs with parameters for the iframe microfrontends
  const userCardUrl = `http://localhost:3001?component=UserCard&userId=${selectedUserId}`;
  const weatherUrl = `http://localhost:3001?component=WeatherWidget&city=${selectedCity}`;
  const productListUrl = `http://localhost:3001?component=ProductList&category=${selectedCategory}`;

  return (
    <AppContainer>
      <Header>
        <Title>Host App 2 - React 19 (Iframe Mode)</Title>
        <Subtitle>
          Using iframe isolation for React version agnostic microfrontends
        </Subtitle>

        <VersionInfo>
          <strong>Iframe Isolation Demo:</strong>
          <br />
          Host App: React 19 | Federated Module: React 18 (isolated in iframe)
        </VersionInfo>
      </Header>

      <Controls>
        <ControlGroup>
          <Label htmlFor='city-select'>Weather City:</Label>
          <Select
            id='city-select'
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </Select>
        </ControlGroup>

        <ControlGroup>
          <Label htmlFor='category-select'>Product Category:</Label>
          <Select
            id='category-select'
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </ControlGroup>

        <ControlGroup>
          <Label htmlFor='user-select'>User ID:</Label>
          <Select
            id='user-select'
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(Number(e.target.value))}
          >
            {userIds.map((id) => (
              <option key={id} value={id}>
                User {id}
              </option>
            ))}
          </Select>
        </ControlGroup>
      </Controls>

      <ComponentsGrid>
        <ComponentSection>
          <SectionTitle>User Card (Iframe Isolated)</SectionTitle>
          <IframeMicrofrontend
            src={userCardUrl}
            title='User Card Component'
            height={200}
          />
        </ComponentSection>

        <ComponentSection>
          <SectionTitle>Weather Widget (Iframe Isolated)</SectionTitle>
          <IframeMicrofrontend
            src={weatherUrl}
            title='Weather Widget Component'
            height={250}
          />
        </ComponentSection>

        <ComponentSection style={{ gridColumn: '1 / -1' }}>
          <SectionTitle>Product List (Iframe Isolated)</SectionTitle>
          <IframeMicrofrontend
            src={productListUrl}
            title='Product List Component'
            height={400}
          />
        </ComponentSection>
      </ComponentsGrid>
    </AppContainer>
  );
};

export default AppIframe;
