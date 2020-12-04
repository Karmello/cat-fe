const webpack = require('webpack')
const path = require('path')
const paths = require('./paths')

module.exports = {
  name: 'server',
  target: 'node',
  mode: 'production',
  entry: './src/server/index.ts',
  output: {
    path: path.resolve(__dirname, './../build/server'),
    filename: 'index.js',
  },
  devtool: 'source-map',
  resolve: {
    extensions: ['.ts', '.tsx', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        include: paths.appSrc,
        loader: ['babel-loader', 'ts-loader'],
      },
      {
        test: /\.(js|jsx)$/,
        include: paths.appSrc,
        loader: 'babel-loader',
      },
      {
        test: /\.css$/,
        include: paths.appSrc,
        loader: 'ignore-loader',
      },
      {
        test: /\.(png|jpe?g|gif)$/i,
        include: paths.appSrc,
        loader: 'file-loader',
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.CI_COMMIT_REF_NAME': JSON.stringify(process.env.CI_COMMIT_REF_NAME),
      'process.env.CI_COMMIT_SHA': JSON.stringify(process.env.CI_COMMIT_SHA),
    }),
  ],
}
