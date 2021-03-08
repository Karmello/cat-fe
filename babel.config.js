module.exports = function (api) {
  api.cache(true)
  return {
    presets: [
      '@babel/preset-react',
      ['@babel/preset-env', { modules: false, loose: true }],
      '@babel/preset-typescript',
    ],
    plugins: ['@babel/plugin-proposal-class-properties'],
  }
}
