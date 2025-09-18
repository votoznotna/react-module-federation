import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const Title = styled.h2`
  color: #333;
  margin-bottom: 20px;
  text-align: center;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
`;

const ProductCard = styled.div`
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 16px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 12px;
`;

const ProductTitle = styled.h3`
  margin: 0 0 8px 0;
  color: #333;
  font-size: 16px;
  line-height: 1.4;
`;

const ProductPrice = styled.p`
  margin: 0;
  color: #e74c3c;
  font-weight: bold;
  font-size: 18px;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #666;
`;

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

interface ProductListProps {
  limit?: number;
  category?: string;
  className?: string;
}

const ProductList: React.FC<ProductListProps> = ({
  limit = 6,
  category = 'electronics',
  className,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://fakestoreapi.com/products/category/${category}?limit=${limit}`
        );
        setProducts(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load products');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [limit, category]);

  if (loading) {
    return (
      <Container className={className}>
        <LoadingSpinner>Loading products...</LoadingSpinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className={className}>
        <p style={{ color: '#e74c3c', textAlign: 'center' }}>{error}</p>
      </Container>
    );
  }

  return (
    <Container className={className}>
      <Title>Products ({category})</Title>
      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id}>
            <ProductImage src={product.image} alt={product.title} />
            <ProductTitle>{product.title}</ProductTitle>
            <ProductPrice>${product.price}</ProductPrice>
          </ProductCard>
        ))}
      </ProductGrid>
    </Container>
  );
};

export default ProductList;
