const baseConfig = require('@cybersafe/config/eslint/base.js');

module.exports = [...baseConfig, { ignores: ['dist/**'] }];
