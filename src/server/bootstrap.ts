process.env.NODE_ENV = 'development'
process.env.REACT_APP_ENV = 'local'
process.env.PUBLIC_URL = 'http://localhost:3000'

require('ts-node/register')
require('tsconfig-paths/register')

require('@babel/register')({
  ignore: [/(node_modules)/],
  presets: ['@babel/preset-react', '@babel/preset-env', '@babel/preset-typescript'],
})

require('ignore-styles')

require('./index')
