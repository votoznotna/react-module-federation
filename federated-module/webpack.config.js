const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  output: {
    publicPath: 'http://localhost:3001/',
  },
  devServer: {
    port: 3001,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    hot: true,
    liveReload: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: {
          loader: 'ts-loader',
          options: {
            transpileOnly: true,
            compilerOptions: {
              noEmit: false,
            },
          },
        },
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'federatedModule',
      filename: 'remoteEntry.js',
      exposes: {
        './UserCard': './src/components/UserCard',
        './ProductList': './src/components/ProductList',
        './WeatherWidget': './src/components/WeatherWidget',
        // Bridge components for React version agnostic support
        './UserCard.bridge': './src/bridge.tsx',
        './ProductList.bridge': './src/bridge.tsx',
        './WeatherWidget.bridge': './src/bridge.tsx',
        './bridge': './src/bridge.tsx',
        // Qiankun entry point
        './qiankun': './src/qiankun.tsx',
        // Micro-App entry point
        './micro-app': './src/micro-app.tsx',
        // Single-SPA exports
        './UserCard.single-spa': './src/components/UserCard.single-spa',
        './WeatherWidget.single-spa':
          './src/components/WeatherWidget.single-spa',
        './ProductList.single-spa': './src/components/ProductList.single-spa',
        // Single-SPA configuration
        './single-spa-config': './src/single-spa-config.js',
      },
      shared: {
        react: {
          singleton: false, // Allow multiple React versions for cross-version compatibility
          requiredVersion: '^18.0.0 || ^19.0.0',
          eager: true,
          strictVersion: false, // Allow version mismatches
        },
        'react-dom': {
          singleton: false, // Allow multiple React DOM versions
          requiredVersion: '^18.0.0 || ^19.0.0',
          eager: true,
          strictVersion: false, // Allow version mismatches
        },
        'styled-components': {
          singleton: true,
          eager: true,
        },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
};
