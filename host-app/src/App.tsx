import React, { Suspense, useState } from 'react';
import styled from 'styled-components';

// Lazy load federated components
const UserCard = React.lazy(() => import('federatedModule/UserCard'));
const ProductList = React.lazy(() => import('federatedModule/ProductList'));
const WeatherWidget = React.lazy(() => import('federatedModule/WeatherWidget'));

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

const LoadingFallback = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #666;
  font-size: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px dashed #dee2e6;
`;

const ErrorBoundary: React.FC<{
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({
  children,
  fallback = (
    <div style={{ color: '#e74c3c', textAlign: 'center', padding: '20px' }}>
      Failed to load component
    </div>
  ),
}) => {
  const [hasError, setHasError] = useState(false);

  React.useEffect(() => {
    const handleError = () => setHasError(true);
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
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

  return (
    <AppContainer>
      <Header>
        <Title>Host App - React 19</Title>
        <Subtitle>Consuming federated modules from React 18</Subtitle>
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
          <SectionTitle>Federated User Card</SectionTitle>
          <ErrorBoundary>
            <Suspense
              fallback={<LoadingFallback>Loading User Card...</LoadingFallback>}
            >
              <UserCard userId={selectedUserId} />
            </Suspense>
          </ErrorBoundary>
        </ComponentSection>

        <ComponentSection>
          <SectionTitle>Federated Weather Widget</SectionTitle>
          <ErrorBoundary>
            <Suspense
              fallback={<LoadingFallback>Loading Weather...</LoadingFallback>}
            >
              <WeatherWidget city={selectedCity} units='metric' />
            </Suspense>
          </ErrorBoundary>
        </ComponentSection>

        <ComponentSection style={{ gridColumn: '1 / -1' }}>
          <SectionTitle>Federated Product List</SectionTitle>
          <ErrorBoundary>
            <Suspense
              fallback={<LoadingFallback>Loading Products...</LoadingFallback>}
            >
              <ProductList limit={6} category={selectedCategory} />
            </Suspense>
          </ErrorBoundary>
        </ComponentSection>
      </ComponentsGrid>
    </AppContainer>
  );
};

export default App;
