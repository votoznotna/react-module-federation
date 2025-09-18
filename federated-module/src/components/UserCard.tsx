import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const CardContainer = styled.div`
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 16px;
  margin: 8px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 300px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const Avatar = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  margin-bottom: 12px;
`;

const Name = styled.h3`
  margin: 0 0 8px 0;
  color: #333;
  font-size: 18px;
`;

const Email = styled.p`
  margin: 0 0 8px 0;
  color: #666;
  font-size: 14px;
`;

const Location = styled.p`
  margin: 0;
  color: #888;
  font-size: 12px;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
  color: #666;
`;

interface User {
  name: {
    first: string;
    last: string;
  };
  email: string;
  location: {
    city: string;
    country: string;
  };
  picture: {
    medium: string;
  };
}

interface UserCardProps {
  userId?: number;
  className?: string;
}

const UserCard: React.FC<UserCardProps> = ({ userId = 1, className }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://randomuser.me/api/?seed=${userId}`
        );
        setUser(response.data.results[0]);
        setError(null);
      } catch (err) {
        setError('Failed to load user data');
        console.error('Error fetching user:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) {
    return (
      <CardContainer className={className}>
        <LoadingSpinner>Loading user...</LoadingSpinner>
      </CardContainer>
    );
  }

  if (error || !user) {
    return (
      <CardContainer className={className}>
        <p style={{ color: '#e74c3c', textAlign: 'center' }}>
          {error || 'User not found'}
        </p>
      </CardContainer>
    );
  }

  return (
    <CardContainer className={className}>
      <Avatar
        src={user.picture.medium}
        alt={`${user.name.first} ${user.name.last}`}
      />
      <Name>
        {user.name.first} {user.name.last}
      </Name>
      <Email>{user.email}</Email>
      <Location>
        {user.location.city}, {user.location.country}
      </Location>
    </CardContainer>
  );
};

export default UserCard;
