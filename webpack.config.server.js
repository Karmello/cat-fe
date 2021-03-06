const path = require('path')
const webpack = require('webpack')
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin')

const { CI_COMMIT_REF_NAME, CI_COMMIT_SHA } = process.env

module.exports = {
  name: 'server',
  mode: 'production',
  target: 'node',
  entry: './src/server/index.ts',
  output: {
    path: path.resolve(__dirname, 'build/server'),
    filename: 'index.js',
  },
  devtool: 'source-map',
  resolve: {
    plugins: [new TsconfigPathsPlugin()],
    extensions: ['.ts', '.tsx', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        include: path.resolve('src'),
        use: [{ loader: 'babel-loader' }, { loader: 'ts-loader' }],
      },
      {
        test: /\.(js|jsx)$/,
        include: path.resolve('src'),
        loader: 'babel-loader',
      },
      {
        test: /\.css$/,
        include: path.resolve('src'),
        loader: 'ignore-loader',
      },
      {
        test: /\.(png|jpe?g|gif)$/i,
        include: path.resolve('src'),
        loader: 'file-loader',
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.CI_COMMIT_REF_NAME': JSON.stringify(CI_COMMIT_REF_NAME),
      'process.env.CI_COMMIT_SHA': JSON.stringify(CI_COMMIT_SHA),
    }),
  ],
}
