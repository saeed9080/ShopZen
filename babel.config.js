module.exports = function (api) {
  api.cache(false);
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: ['react-native-worklets/plugin', ['module:react-native-dotenv']],
  };
};
// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
//   plugins: ['react-native-worklets/plugin'],
// };
