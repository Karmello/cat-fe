process.env.NODE_ENV = 'development'
process.env.REACT_APP_ENV = 'local'
process.env.PUBLIC_URL = 'http://localhost:3000'

require('tsconfig-paths/register')
require('./index')
