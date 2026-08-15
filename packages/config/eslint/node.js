const base = require('./base.js');

module.exports = [
  ...base,
  {
    rules: {
      // NestJS's emitDecoratorMetadata needs a real (value) import of any class
      // referenced only in a constructor parameter type, to emit correct
      // design:type metadata for dependency injection. `import type` erases the
      // import from the compiled output and silently breaks DI resolution for
      // that provider, so this rule is off for backend/worker code.
      '@typescript-eslint/consistent-type-imports': 'off',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['*mobile*', '*admin*'],
              message: 'Backend services must not import client application code.',
            },
          ],
        },
      ],
    },
  },
];
