const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  devServer: {
    port: 3002,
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
      name: 'hostApp2',
      remotes: {
        federatedModule: 'federatedModule@http://localhost:3001/remoteEntry.js',
      },
      shared: {
        react: {
          singleton: false, // Allow multiple React versions
          requiredVersion: '^18.0.0 || ^19.0.0',
          eager: true, // Eager load to match federated module
          strictVersion: false, // Allow version mismatches
        },
        'react-dom': {
          singleton: false, // Allow multiple React DOM versions
          requiredVersion: '^18.0.0 || ^19.0.0',
          eager: true, // Eager load to match federated module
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
