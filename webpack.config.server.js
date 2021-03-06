const webpack = require('webpack')
const path = require('path')

module.exports = {
  name: 'server',
  target: 'node',
  mode: 'production',
  entry: './src/server/index.ts',
  output: {
    path: path.resolve(__dirname, './build/server'),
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
        include: path.resolve('./src'),
        use: [{ loader: 'babel-loader' }, { loader: 'ts-loader' }],
      },
      {
        test: /\.(js|jsx)$/,
        include: path.resolve('./src'),
        loader: 'babel-loader',
      },
      {
        test: /\.css$/,
        include: path.resolve('./src'),
        loader: 'ignore-loader',
      },
      {
        test: /\.(png|jpe?g|gif)$/i,
        include: path.resolve('./src'),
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
