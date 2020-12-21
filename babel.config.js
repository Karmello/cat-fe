module.exports = function (api) {
  //
  api.cache(true)

  const presets = ['@babel/preset-react', '@babel/preset-env', '@babel/preset-typescript']

  const plugins = [
    [
      'module-resolver',
      {
        alias: {
          '^shared(.+)': './src/lib/ask-the-world-shared/\\1',
          '^src(.+)': './src/\\1',
          '^(client|server|utils|mocks|dictionary)(.+)': './src/\\1/\\2',
        },
      },
    ],
    '@babel/plugin-proposal-class-properties',
  ]

  const env = {}

  return {
    presets,
    plugins,
    env,
  }
}
