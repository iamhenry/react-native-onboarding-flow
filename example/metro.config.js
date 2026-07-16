const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;
const libraryRoot = path.resolve(projectRoot, '..');
const config = getDefaultConfig(projectRoot);

config.watchFolders = [libraryRoot];
config.resolver.disableHierarchicalLookup = true;
config.resolver.nodeModulesPaths = [
  path.join(projectRoot, 'node_modules'),
  path.join(projectRoot, 'node_modules/expo/node_modules'),
];
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'react-native-onboarding-flow') {
    return {
      type: 'sourceFile',
      filePath: path.join(libraryRoot, 'src/index.ts'),
    };
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
