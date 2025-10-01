// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Disable watchman for better stability
config.resolver.useWatchman = false;

// Fix for Metro TerminalReporter issue
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Production-specific optimizations
const isProduction = process.env.NODE_ENV === 'production';

// Configure NativeWind with production optimizations
const nativeWindConfig = {
  input: './global.css',
  configPath: './tailwind.config.js',
  disableTypeScriptGeneration: isProduction,
  cacheDir: './node_modules/.cache/nativewind',
};

// Apply NativeWind configuration
const configWithNativeWind = withNativeWind(config, nativeWindConfig);

// Ensure proper module resolution for worklets
configWithNativeWind.resolver.alias = {
  ...configWithNativeWind.resolver.alias,
  'react-native-worklets/plugin': require.resolve('react-native-worklets/plugin'),
};

// Production-specific Metro optimizations
if (isProduction) {
  configWithNativeWind.transformer.minifierConfig = {
    mangle: { keep_fnames: true },
    output: { ascii_only: true, quote_keys: true, wrap_iife: true },
    sourceMap: { includeSources: false },
    toplevel: false,
    warnings: false,
  };
  configWithNativeWind.resolver.platforms = ['ios', 'android', 'web'];
  configWithNativeWind.resetCache = true;
} else {
  configWithNativeWind.resetCache = false;
}

module.exports = configWithNativeWind;
