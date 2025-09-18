declare module 'federatedModule/UserCard' {
  import { ComponentType } from 'react';

  interface UserCardProps {
    userId?: number;
    className?: string;
  }

  const UserCard: ComponentType<UserCardProps>;
  export default UserCard;
}

declare module 'federatedModule/ProductList' {
  import { ComponentType } from 'react';

  interface ProductListProps {
    limit?: number;
    category?: string;
    className?: string;
  }

  const ProductList: ComponentType<ProductListProps>;
  export default ProductList;
}

declare module 'federatedModule/WeatherWidget' {
  import { ComponentType } from 'react';

  interface WeatherWidgetProps {
    city?: string;
    units?: 'metric' | 'imperial';
    className?: string;
  }

  const WeatherWidget: ComponentType<WeatherWidgetProps>;
  export default WeatherWidget;
}
