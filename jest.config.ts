module.exports = {
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/src/client/setup/fileMock.js',
    '\\.(css|scss)$': 'identity-obj-proxy',
    '^atw-shared/(.+)$': '<rootDir>/src/ext/ask-the-world-shared/source/$1',
    '^client/(.+)$': '<rootDir>/src/client/$1',
  },
  modulePathIgnorePatterns: ['<rootDir>/src/ext'],
  setupFilesAfterEnv: ['<rootDir>/src/client/setup/test-setup.ts'],
  snapshotResolver: '<rootDir>/src/client/setup/snapshotResolver.js',
  collectCoverageFrom: [
    'src/client/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/client/ui-building-blocks/AppUiPreview/**/*',
  ],
  coverageReporters: ['lcov'],
  automock: false,
}
