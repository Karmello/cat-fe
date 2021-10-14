import express from 'express'
import { createServer } from 'https'
import { readFileSync } from 'fs'
import path from 'path'
import { createProxyMiddleware } from 'http-proxy-middleware'
import helmet from 'helmet'

import { Env } from 'shared/utils/index'
import { RootController, InfoController } from 'server/controllers/index'

const { NODE_ENV, APP_ENV, APP_LANG, SERVER_PORT, API_PATH, API_URL } = process.env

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

if (NODE_ENV === Env.Prod) {
  app.get('/', RootController)
  app.use(express.static(APP_ENV !== Env.Local ? 'client' : 'build/client'))
  app.get('*', RootController)
}

if (NODE_ENV !== Env.Test) {
  const onStarted = (err?) => {
    if (err) return console.log(err)
    console.log(
      `Server listening on port ${SERVER_PORT}`,
      { NODE_ENV, APP_ENV, APP_LANG, API_URL },
      '\n'
    )
  }
  if (APP_ENV === Env.Local) {
    createServer(
      {
        key: readFileSync(path.resolve('./../ssl/local/localhost.decrypted.key'), {
          encoding: 'utf-8',
        }),
        cert: readFileSync(path.resolve('./../ssl/local/localhost.crt'), { encoding: 'utf-8' }),
      },
      app
    ).listen(SERVER_PORT, onStarted)
  } else {
    createServer(
      {
        key: readFileSync(path.resolve('./../ssl/key.pem'), { encoding: 'utf-8' }),
        cert: readFileSync(path.resolve('./../ssl/cert.pem'), { encoding: 'utf-8' }),
        ca: readFileSync(path.resolve('./../ssl/ca.pem'), { encoding: 'utf-8' }),
        passphrase: 'zH3N3K4DKY',
      },
      app
    ).listen(SERVER_PORT, onStarted)
  }
}

export default app
