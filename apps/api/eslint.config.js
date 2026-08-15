const nodeConfig = require('@cybersafe/config/eslint/node.js');

module.exports = [...nodeConfig, { ignores: ['prisma/generated/**'] }];
