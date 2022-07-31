import { config as dotenvConfig } from 'dotenv'
dotenvConfig({ path: 'env/.env' })

import express from 'express'
import { createServer } from 'http'
import { createProxyMiddleware } from 'http-proxy-middleware'
import helmet from 'helmet'

import { AppEnv } from 'atw-shared/utils'
import { RootController, InfoController } from './controllers'

const { NODE_ENV, APP_ENV, APP_LANG, PORT, API_URL, API_PATH } = process.env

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

app.get('/', RootController)
app.use(express.static('build/client'))
app.get('*', RootController)

if (NODE_ENV !== AppEnv.Test) {
  const onStarted = (err?) => {
    if (err) return console.log(err)
    console.log(
      `Server listening on port ${PORT}`,
      { NODE_ENV, APP_ENV, APP_LANG, API_URL },
      '\n'
    )
  }
  createServer(app).listen(PORT, onStarted)
}

export default app
