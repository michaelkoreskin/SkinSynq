module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      'babel-preset-expo'
    ],
    plugins: [
      // NativeWind plugin for CSS-in-JS support
      'nativewind/babel',
      // React Native Reanimated plugin (for v3.x) - must be last
      'react-native-reanimated/plugin',
    ],
  };
};
