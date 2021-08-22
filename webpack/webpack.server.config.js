const path = require('path')
const webpack = require('webpack')
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin')
const TerserPlugin = require('terser-webpack-plugin')

const { CI_COMMIT_REF_NAME, CI_COMMIT_SHA, APP_LANG = 'PL' } = process.env

module.exports = {
  name: 'server',
  mode: 'production',
  target: 'node',
  devtool: false,
  entry: 'src/server/index.ts',
  output: {
    path: path.resolve(__dirname, '../build'),
    filename: 'server.js',
  },
  optimization: {
    minimizer: [new TerserPlugin({ extractComments: false })],
  },
  resolve: {
    plugins: [new TsconfigPathsPlugin()],
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        include: path.resolve(__dirname, '../src'),
        loader: 'ts-loader',
      },
      {
        test: /\.(js|jsx)$/,
        include: path.resolve(__dirname, '../src'),
        loader: 'babel-loader',
      },
      {
        test: /\.(css|png)$/,
        include: path.resolve(__dirname, '../src'),
        loader: 'ignore-loader',
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.CI_COMMIT_REF_NAME': JSON.stringify(CI_COMMIT_REF_NAME),
      'process.env.CI_COMMIT_SHA': JSON.stringify(CI_COMMIT_SHA),
      'process.env.BUILD_TIMESTAMP': JSON.stringify(Date.now()),
      'process.env.APP_LANG': JSON.stringify(APP_LANG),
    }),
  ],
}
