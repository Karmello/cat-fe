const webpackClientConfig = require('../webpack/webpack.client.config.js')

module.exports = {
  stories: ['../src/**/*.stories.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-essentials'],
  webpackFinal: async (config, { configType }) => {
    config.resolve.plugins = [...config.resolve.plugins, ...webpackClientConfig.resolve.plugins]
    return config
  },
}
