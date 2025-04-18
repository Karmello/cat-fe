import express from 'express'
import { createServer } from 'http'
import { createProxyMiddleware } from 'http-proxy-middleware'
import helmet from 'helmet'

import { RootController, InfoController } from './controllers'

const { NODE_ENV, SERVER_PORT, API_URL, API_PATH, RECAPTCHA_SITE_KEY, LOCAL_ENV } =
  process.env

const PORT = SERVER_PORT || process.env.PORT

const app = express()

if (NODE_ENV === 'production') {
  app.enable('trust proxy')
  app.use((req, res, next) => {
    if (req.secure || LOCAL_ENV === 'true') {
      next()
    } else {
      res.redirect('https://' + req.hostname + req.url)
    }
  })
}

app.use(helmet.frameguard())
app.use(helmet.hidePoweredBy())

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'img-src': [
        "'self'",
        'blob: data',
        'data:',
        'flagsapi.com',
        'cat-fe-assets.s3.eu-central-1.amazonaws.com',
      ],
      'connect-src': [
        "'self'",
        'cat-local.s3.eu-central-1.amazonaws.com',
        'cat-develop.s3.eu-central-1.amazonaws.com',
        'cat-staging.s3.eu-central-1.amazonaws.com',
        'cat-product.s3.eu-central-1.amazonaws.com',
      ],
      'script-src': [
        "'self'",
        'https://www.google.com/recaptcha/',
        'https://www.gstatic.com/recaptcha/',
      ],
      'frame-src': [
        "'self'",
        'https://www.google.com/recaptcha/',
        'https://recaptcha.google.com/recaptcha/',
      ],
    },
  })
)

app.use(
  API_PATH,
  createProxyMiddleware({
    target: API_URL,
    pathRewrite: { '^/api': '' },
    changeOrigin: true,
    secure: NODE_ENV === 'production',
  })
)

if (NODE_ENV === 'production') {
  app.get(/.*[a-z]\.js$/, (req, res, next) => {
    if (req.header('Accept-Encoding').includes('br')) {
      req.url = req.url + '.br'
      res.set('Content-Encoding', 'br')
      res.set('Content-Type', 'application/javascript; charset=UTF-8')
    }
    next()
  })
}

app.get('/info', InfoController)

app.get('/', RootController)
app.use(express.static('build/client'))
app.get(/(.*)/, RootController)

if (NODE_ENV !== 'test') {
  const onStarted = () => {
    console.log(
      `Server listening on port ${PORT}`,
      { NODE_ENV, API_URL, RECAPTCHA_SITE_KEY },
      '\n'
    )
  }
  createServer(app).listen(PORT, onStarted)
}

export default app
