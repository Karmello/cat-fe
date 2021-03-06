/* istanbul ignore file */
import express from 'express'
import { createServer } from 'https'
import { readFileSync } from 'fs'
import path from 'path'
import { createProxyMiddleware } from 'http-proxy-middleware'
import helmet from 'helmet'
import dotenv from 'dotenv'

import { Env } from 'shared/utils/index'
import { RootController, InfoController } from 'server/controllers/index'

const isRemoteEnv = process.env.REACT_APP_ENV !== Env.Local
if (!isRemoteEnv) dotenv.config({ path: 'env/.env.local' })

const { NODE_ENV, REACT_APP_ENV, PORT, PUBLIC_URL, API_PATH, API_URL } = process.env

const app = express()

app.use(
  API_PATH,
  createProxyMiddleware({
    target: API_URL,
    changeOrigin: true,
    pathRewrite: {
      '^/api': '',
    },
    secure: false,
  })
)

app.use(helmet.frameguard())
app.use(helmet.hidePoweredBy())

app.get('/info', InfoController)
app.get('/', RootController)
app.use(express.static(!isRemoteEnv ? 'build/client' : 'client'))

app.get('*', RootController)

if (NODE_ENV !== 'test') {
  const onStarted = (err?) => {
    if (err) return console.log(err)
    console.log(
      `Server listening on port ${PORT}`,
      { NODE_ENV, REACT_APP_ENV, PUBLIC_URL, API_URL },
      '\n'
    )
  }
  if (isRemoteEnv) {
    createServer(
      {
        key: readFileSync(path.resolve('./../ssl/key.pem'), { encoding: 'utf-8' }),
        cert: readFileSync(path.resolve('./../ssl/cert.pem'), { encoding: 'utf-8' }),
        ca: readFileSync(path.resolve('./../ssl/ca.pem'), { encoding: 'utf-8' }),
        passphrase: 'zH3N3K4DKY',
      },
      app
    ).listen(PORT, onStarted)
  } else {
    app.listen(PORT, onStarted)
  }
}

export default app
