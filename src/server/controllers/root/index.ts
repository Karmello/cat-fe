import createStore from 'client/store'
import getTemplateString from './getTemplateString'

export default (req, res) => {
  /* istanbul ignore next */
  if (req.url === '/sockjs-node') return
  const store = createStore({
    environment: {
      NODE_ENV: process.env.NODE_ENV,
      REACT_APP_ENV: process.env.REACT_APP_ENV,
      PUBLIC_URL: process.env.PUBLIC_URL,
      API_URL: process.env.API_URL,
      API_PROXY_TARGET_URL: process.env.API_PROXY_TARGET_URL,
      AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
      AWS_REGION: process.env.AWS_REGION,
      AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME,
      AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
      AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    },
    configuration: {
      serverSideRendered: true,
    },
  })

  getTemplateString(store).then(
    str => res.send(str),
    err => res.status(404).end(JSON.stringify(err))
  )
}
