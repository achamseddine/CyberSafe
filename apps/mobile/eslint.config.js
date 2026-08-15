const reactConfig = require('@cybersafe/config/eslint/react.js');

module.exports = [...reactConfig, { ignores: ['.expo/**', 'dist/**'] }];
