const path = require('path')
const fs = require('fs')
const webpack = require('webpack')
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const Dotenv = require('dotenv-webpack')
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin')
const TerserPlugin = require('terser-webpack-plugin')
// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin
const CopyPlugin = require('copy-webpack-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')

const { HotModuleReplacementPlugin, ProvidePlugin } = webpack

const { NODE_ENV, APP_LANG = 'PL', AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env
const isDevMode = NODE_ENV === 'development'

module.exports = {
  name: 'client',
  mode: NODE_ENV,
  target: 'web',
  devtool: isDevMode ? 'eval-cheap-module-source-map' : false,
  cache: true,
  entry: {
    main: 'src/client/index.ts',
  },
  output: {
    path: path.resolve(__dirname, '../build/client'),
    filename: 'js/[name].js',
    pathinfo: false,
  },
  optimization: {
    minimizer: [new TerserPlugin({ extractComments: false }), new CssMinimizerPlugin()],
    runtimeChunk: {
      name: 'runtime',
    },
    splitChunks: {
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendor',
          chunks: 'all',
        },
      },
    },
  },
  devServer: isDevMode
    ? {
        contentBase: path.resolve(__dirname, '../public'),
        compress: false,
        host: '0.0.0.0',
        port: 3000,
        hot: true,
        historyApiFallback: true,
        proxy: {
          '/api': {
            target: 'https://fe:8000',
            secure: false,
          },
        },
        https: {
          key: fs.readFileSync(path.resolve('../certs/localhost.key'), { encoding: 'utf-8' }),
          cert: fs.readFileSync(path.resolve('../certs/localhost.crt'), { encoding: 'utf-8' }),
        },
        watchOptions: {
          aggregateTimeout: 200,
          poll: 1000,
        },
      }
    : undefined,
  resolve: {
    plugins: [new TsconfigPathsPlugin()],
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
    alias: {
      'react-dom': '@hot-loader/react-dom',
    },
  },
  plugins: [
    new NodePolyfillPlugin(),
    new ProvidePlugin({ process: 'process/browser' }),
    new MiniCssExtractPlugin(),
    ...(isDevMode
      ? [
          new Dotenv({ path: path.resolve(__dirname, '../env/.env') }),
          new HotModuleReplacementPlugin(),
          // new BundleAnalyzerPlugin({ openAnalyzer: false }),
        ]
      : [
          new CopyPlugin({
            patterns: [
              {
                from: path.resolve(__dirname, '../public'),
                to: path.resolve(__dirname, '../build/client'),
              },
            ],
          }),
        ]),
    new webpack.DefinePlugin({
      'process.env.APP_LANG': JSON.stringify(APP_LANG),
      'process.env.AWS_ACCESS_KEY_ID': JSON.stringify(AWS_ACCESS_KEY_ID),
      'process.env.AWS_SECRET_ACCESS_KEY': JSON.stringify(AWS_SECRET_ACCESS_KEY),
    }),
  ],
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        include: path.resolve(__dirname, '../src'),
        loader: 'ts-loader',
      },
      {
        test: /\.css$/,
        include: path.resolve(__dirname, '../src'),
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
      {
        test: /\.css$/,
        include:
          /[/\\]node_modules[/\\](semantic-ui-css|react-semantic-ui-datepickers|rsuite|)[/\\]/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
      {
        test: /\.(ttf|eot|woff|woff2)$/,
        use: {
          loader: 'file-loader',
          options: { esModule: false, outputPath: 'assets/fonts' },
        },
      },
      {
        test: /\.(png|jpe?g|gif)$/,
        use: {
          loader: 'file-loader',
          options: { esModule: false, outputPath: 'assets/imgs' },
        },
      },
      {
        test: /\.svg$/,
        use: {
          loader: 'file-loader',
          options: { esModule: false, outputPath: 'assets/svgs' },
        },
      },
    ],
  },
}
