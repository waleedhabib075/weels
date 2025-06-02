const createExpoWebpackConfigAsync = require('@expo/webpack-config');
const path = require('path');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);
  
  // Add React Native Web aliases
  config.resolve.alias = {
    ...config.resolve.alias,
    'react-native$': 'react-native-web',
    'react-native-maps': 'react-native-web-maps',
  };

  // Handle file extensions properly
  config.resolve.extensions = [
    '.web.js', 
    '.web.jsx', 
    '.web.ts', 
    '.web.tsx',
    '.js', 
    '.jsx', 
    '.ts', 
    '.tsx',
    ...config.resolve.extensions,
  ];

  // Add historyApiFallback for client-side routing
  // This is crucial for handling direct URL access and page reloads
  if (config.devServer) {
    config.devServer.historyApiFallback = {
      disableDotRule: true,
      index: '/',
    };
  }

  // Add public path for assets
  config.output = {
    ...config.output,
    publicPath: '/',
  };

  return config;
};
