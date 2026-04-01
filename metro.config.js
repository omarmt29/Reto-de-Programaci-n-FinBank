const fs = require('fs');
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

/** Metro + Windows: extensionless `./materialtimepicker` from androidUtils can fail to resolve. */
const datetimePickerSrc = path.join(
  __dirname,
  'node_modules',
  '@react-native-community',
  'datetimepicker',
  'src'
);

function resolveDateTimePickerMaterialModule(context, moduleName, platform) {
  const origin = context.originModulePath.split(path.sep).join('/');
  if (!origin.includes('@react-native-community/datetimepicker/src/androidUtils.js')) {
    return null;
  }

  const resolveSibling = (androidName, fallbackName) => {
    const name = platform === 'android' ? androidName : fallbackName;
    const filePath = path.join(datetimePickerSrc, name);
    return fs.existsSync(filePath) ? filePath : null;
  };

  if (moduleName === './materialtimepicker') {
    const filePath = resolveSibling(
      'materialtimepicker.android.js',
      'materialtimepicker.js'
    );
    return filePath ? { type: 'sourceFile', filePath } : null;
  }

  if (moduleName === './materialdatepicker') {
    const filePath = resolveSibling(
      'materialdatepicker.android.js',
      'materialdatepicker.js'
    );
    return filePath ? { type: 'sourceFile', filePath } : null;
  }

  return null;
}

const upstreamResolveRequest = config.resolver?.resolveRequest;

config.resolver = {
  ...config.resolver,
  resolveRequest(context, moduleName, platform) {
    const forced = resolveDateTimePickerMaterialModule(
      context,
      moduleName,
      platform
    );
    if (forced) return forced;
    if (upstreamResolveRequest) {
      return upstreamResolveRequest(context, moduleName, platform);
    }
    return context.resolveRequest(context, moduleName, platform);
  },
};

module.exports = withNativeWind(config, { input: './global.css' });
