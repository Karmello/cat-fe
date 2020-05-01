const path = require('path')
const paths = require('./paths')

const { NODE_ENV = 'development' } = process.env

module.exports = {
  name: 'server',
  target: 'node',
  mode: NODE_ENV,
  entry: './src/server/index.ts',
  output: {
    path: path.resolve(__dirname, './../build/server'),
    filename: 'index.js',
  },
  devtool: NODE_ENV !== 'development' ? 'source-map' : 'none',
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
    ],
  },
}
