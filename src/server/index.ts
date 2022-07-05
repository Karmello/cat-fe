require('dotenv').config({ path: 'env/.env' })

import express from 'express'
import { createServer as createSecuredServer } from 'https'
import { createServer } from 'http'
import { readFileSync } from 'fs'
import path from 'path'
import { createProxyMiddleware } from 'http-proxy-middleware'
import helmet from 'helmet'

import { AppEnv, BundleMode } from 'shared/utils/index'
import { RootController, InfoController } from 'server/controllers/index'

const {
  NODE_ENV,
  APP_ENV,
  APP_LANG,
  SERVER_PORT = process.env.PORT,
  API_URL,
  API_PATH,
  DOMAIN,
  // SSL_PASSPHRASE,
} = process.env

const app = express()

app.use(helmet.frameguard())
app.use(helmet.hidePoweredBy())

app.use(
  API_PATH,
  createProxyMiddleware({
    target: API_URL,
    pathRewrite: { '^/api': '' },
    changeOrigin: true,
    secure: false,
  })
)

app.get('/info', InfoController)

if (NODE_ENV === BundleMode.Prod) {
  app.get('/', RootController)
  app.use(express.static(APP_ENV !== AppEnv.Local ? 'client' : 'build/client'))
  app.get('*', RootController)
}

if (NODE_ENV !== AppEnv.Test) {
  const onStarted = (err?) => {
    if (err) return console.log(err)
    console.log(
      `Server listening on port ${SERVER_PORT}`,
      { NODE_ENV, APP_ENV, APP_LANG, DOMAIN, API_URL },
      '\n'
    )
  }
  if (APP_ENV === AppEnv.Local) {
    createSecuredServer(
      {
        key: readFileSync(path.resolve('../certs/localhost.key'), { encoding: 'utf-8' }),
        cert: readFileSync(path.resolve('../certs/localhost.crt'), { encoding: 'utf-8' }),
      },
      app
    ).listen(SERVER_PORT, onStarted)
  } else {
    createServer(
      // {
      //   key: readFileSync(path.resolve('./../ssl/remote.key'), { encoding: 'utf-8' }),
      //   cert: readFileSync(path.resolve('./../ssl/remote.crt'), { encoding: 'utf-8' }),
      //   passphrase: SSL_PASSPHRASE,
      // },
      app
    ).listen(SERVER_PORT, onStarted)
  }
}

export default app
