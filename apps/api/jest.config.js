module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: ['src/**/*.(t|j)s'],
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@cybersafe/contracts$': '<rootDir>/../../packages/contracts/src/index.ts',
    '^@cybersafe/security-rules$': '<rootDir>/../../packages/security-rules/src/index.ts',
  },
};
