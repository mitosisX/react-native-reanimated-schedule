const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const {
  wrapWithReanimatedMetroConfig,
} = require("react-native-reanimated/metro-config");

const config = getDefaultConfig(__dirname);

// module.exports = withNativeWind(config, { input: "./global.css" });
// module.exports = wrapWithReanimatedMetroConfig(config);

const configWithNativeWind = withNativeWind(config, { input: "./global.css" });
const finalConfig = wrapWithReanimatedMetroConfig(configWithNativeWind);
module.exports = finalConfig;
