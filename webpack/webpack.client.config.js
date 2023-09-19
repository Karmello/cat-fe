const path = require('path')
const webpack = require('webpack')
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin')
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin')
const TerserPlugin = require('terser-webpack-plugin')
const CopyPlugin = require('copy-webpack-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const BrotliPlugin = require('brotli-webpack-plugin')

const { ProvidePlugin } = webpack

const { CLIENT_PORT, SERVER_PORT, NODE_ENV, API_PATH } = process.env

const isDevMode = NODE_ENV === 'development'

module.exports = {
  name: 'client',
  mode: NODE_ENV,
  target: 'web',
  devtool: isDevMode ? 'eval-source-map' : 'source-map',
  cache: true,
  entry: {
    main: 'src/client/index.tsx',
    aboutPage: 'src/client/pages/AboutPage/about-page',
    authPage: 'src/client/pages/AuthPage/auth-page',
    browseQuestionsPage: 'src/client/pages/BrowseQuestionsPage/browse-questions-page',
    createQuestionPage: 'src/client/pages/CreateQuestionPage/create-question-page',
    homePage: 'src/client/pages/HomePage/home-page',
    profilePage: 'src/client/pages/ProfilePage/profile-page',
    questionPage: 'src/client/pages/QuestionPage/question-page',
    randomQuestionPage: 'src/client/pages/RandomQuestionPage/random-question-page',
    settingsPage: 'src/client/pages/SettingsPage/settings-page',
  },
  output: {
    path: path.resolve(__dirname, '../build/client'),
    filename: 'js/[name].js',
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
        hot: true,
        static: path.resolve(__dirname, '../public'),
        compress: false,
        host: '0.0.0.0',
        port: CLIENT_PORT,
        historyApiFallback: true,
        proxy: {
          '/api': {
            target: 'http://fe:' + SERVER_PORT,
            secure: false,
          },
        },
      }
    : undefined,
  resolve: {
    plugins: [new TsconfigPathsPlugin()],
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
    symlinks: false,
    cacheWithContext: false,
  },
  plugins: [
    new NodePolyfillPlugin(),
    new ProvidePlugin({ process: 'process/browser' }),
    ...(isDevMode
      ? [
          new webpack.EnvironmentPlugin([
            'AWS_BUCKET_URL',
            'RECAPTCHA_SITE_KEY',
            'DONATION_PAYMENT_LINK',
            'FULL_ACCOUNT_PAYMENT_LINK',
          ]),
        ]
      : [
          new BrotliPlugin({
            asset: '[file].br',
            test: /\.(js)$/,
          }),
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
      'process.env.NODE_ENV': JSON.stringify(NODE_ENV),
      'process.env.API_PATH': JSON.stringify(API_PATH),
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/,
        include:
          /[/\\]node_modules[/\\](semantic-ui-css|react-semantic-ui-datepickers|react-toastify)[/\\]/,
        use: [
          {
            loader: 'style-loader',
            options: {
              insert: 'head',
              injectType: 'singletonStyleTag',
            },
          },
          'css-loader',
        ],
      },
      {
        test: /\.less$/,
        include: /[/\\]node_modules[/\\](rsuite)[/\\]/,
        use: [
          {
            loader: 'style-loader',
            options: {
              insert: 'head',
              injectType: 'singletonStyleTag',
            },
          },
          'css-loader',
          'less-loader',
        ],
      },
      {
        test: /\.scss$/,
        include: path.resolve(__dirname, '../src'),
        use: [
          {
            loader: 'style-loader',
            options: {
              insert: 'head',
              injectType: 'singletonStyleTag',
            },
          },
          'css-loader',
          'sass-loader',
        ],
      },
      {
        test: /\.(ts|tsx)$/,
        include: path.resolve(__dirname, '../src'),
        loader: 'ts-loader',
      },
      {
        test: /\.(ttf|eot|woff|woff2)$/,
        include: [/[/\\]node_modules[/\\](semantic-ui-css)[/\\]/],
        type: 'asset/resource',
      },
      {
        test: /\.(png|jpe?g|gif)$/,
        include: [
          path.resolve(__dirname, '../src/client/assets'),
          /[/\\]node_modules[/\\](semantic-ui-css)[/\\]/,
        ],
        type: 'asset/resource',
      },
      {
        test: /\.svg$/,
        include: /[/\\]node_modules[/\\](semantic-ui-css)[/\\]/,
        type: 'asset/resource',
      },
    ],
  },
}
