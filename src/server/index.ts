/* istanbul ignore file */
import express from 'express'
import https, { createServer } from 'https'
import { readFileSync } from 'fs'
import path from 'path'
import { createProxyMiddleware } from 'http-proxy-middleware'

import { Env } from 'shared/utils/index'
import { STATIC_RESOURCES_PATH, STATIC_RESOURCES_PATH_LOCAL } from 'utils/index'
import { RootController } from 'server/controllers'

require('../../config/env')

const { NODE_ENV, REACT_APP_ENV, PUBLIC_URL, API_URL, API_PROXY_TARGET_URL } = process.env
const isRemoteEnv = REACT_APP_ENV && REACT_APP_ENV !== Env.Local
const PORT = isRemoteEnv ? process.env.PORT : 8000

const app = express()

if (isRemoteEnv) {
  app.use(
    '/api',
    createProxyMiddleware({
      agent: https.globalAgent,
      target: API_PROXY_TARGET_URL,
      changeOrigin: true,
      pathRewrite: {
        '^/api': '',
      },
    })
  )
}

app.get('/status', (req, res) => res.status(200).send('OK'))
app.get('/', RootController)
app.use(express.static(isRemoteEnv ? STATIC_RESOURCES_PATH : STATIC_RESOURCES_PATH_LOCAL))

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
        key: readFileSync(path.resolve('server/ssl/key.pem'), { encoding: 'utf-8' }),
        cert: readFileSync(path.resolve('server/ssl/cert.pem'), { encoding: 'utf-8' }),
        ca: readFileSync(path.resolve('server/ssl/ca.pem'), { encoding: 'utf-8' }),
        passphrase: 'zH3N3K4DKY',
      },
      app
    ).listen(PORT, onStarted)
  } else {
    app.listen(PORT, onStarted)
  }
}

export default app
