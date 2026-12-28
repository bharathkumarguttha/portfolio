module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  transform: {
    '^.+\\.jsx?$': [
      'babel-jest',
      {
        presets: [['@babel/preset-react', { runtime: 'automatic' }]],
        plugins: [
          '@babel/plugin-transform-modules-commonjs',
          require.resolve('./tests/vite-base-url.cjs'),
        ],
      },
    ],
  },
}
