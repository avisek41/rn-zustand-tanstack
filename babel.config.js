module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ["react-native-reanimated/plugin"],
    [
      "module-resolver",
      {
        root: ["./src"],
        extensions: [".ios.js", ".android.js", ".js", ".ts", ".tsx", ".json"],
        alias: {
          src: ["./src"],
          "@components": "./src/components/index",
          "@screens": "./src/screens/index",
          "@context": "./src/context/index",
          "@hooks": "./src/hooks/index",
          "@types": "./src/types/index",
          "@assets": "./src/assets/index",
          "@utils": "./src/utils/index",
          "@configs": "./src/configs/index",
          "@constant": "./src/constant/index",
        },
      },
    ],
  ],
};
