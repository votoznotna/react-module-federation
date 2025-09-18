import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const WidgetContainer = styled.div`
  border: 1px solid #e1e5e9;
  border-radius: 12px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  max-width: 300px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

const Location = styled.h3`
  margin: 0 0 16px 0;
  font-size: 18px;
  text-align: center;
`;

const Temperature = styled.div`
  text-align: center;
  margin-bottom: 16px;
`;

const TempValue = styled.div`
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 4px;
`;

const TempUnit = styled.span`
  font-size: 24px;
  opacity: 0.8;
`;

const Description = styled.p`
  text-align: center;
  margin: 0 0 16px 0;
  font-size: 16px;
  text-transform: capitalize;
`;

const Details = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  opacity: 0.9;
`;

const DetailItem = styled.div`
  text-align: center;
`;

const DetailLabel = styled.div`
  font-size: 12px;
  margin-bottom: 4px;
`;

const DetailValue = styled.div`
  font-weight: bold;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 150px;
  color: white;
`;

interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    description: string;
    main: string;
  }>;
  wind: {
    speed: number;
  };
}

interface WeatherWidgetProps {
  city?: string;
  units?: 'metric' | 'imperial';
  className?: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({
  city = 'London',
  units = 'metric',
  className,
}) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const API_KEY = 'demo'; // In production, use environment variable
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${units}`
        );
        setWeather(response.data);
        setError(null);
      } catch (err) {
        // Fallback to mock data for demo purposes
        setWeather({
          name: city,
          main: {
            temp: 22,
            humidity: 65,
            pressure: 1013,
          },
          weather: [
            {
              description: 'partly cloudy',
              main: 'Clouds',
            },
          ],
          wind: {
            speed: 3.5,
          },
        });
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city, units]);

  if (loading) {
    return (
      <WidgetContainer className={className}>
        <LoadingSpinner>Loading weather...</LoadingSpinner>
      </WidgetContainer>
    );
  }

  if (error || !weather) {
    return (
      <WidgetContainer className={className}>
        <p style={{ textAlign: 'center', color: '#ffeb3b' }}>
          Weather data unavailable
        </p>
      </WidgetContainer>
    );
  }

  const tempUnit = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  return (
    <WidgetContainer className={className}>
      <Location>{weather.name}</Location>
      <Temperature>
        <TempValue>
          {Math.round(weather.main.temp)}
          <TempUnit>{tempUnit}</TempUnit>
        </TempValue>
      </Temperature>
      <Description>{weather.weather[0].description}</Description>
      <Details>
        <DetailItem>
          <DetailLabel>Humidity</DetailLabel>
          <DetailValue>{weather.main.humidity}%</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>Pressure</DetailLabel>
          <DetailValue>{weather.main.pressure} hPa</DetailValue>
        </DetailItem>
        <DetailItem>
          <DetailLabel>Wind</DetailLabel>
          <DetailValue>
            {weather.wind.speed} {speedUnit}
          </DetailValue>
        </DetailItem>
      </Details>
    </WidgetContainer>
  );
};

export default WeatherWidget;
