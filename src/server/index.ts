/* istanbul ignore file */

import express from 'express'

import { RootController } from 'server/controllers'
import { Env } from 'shared/utils/index'

require('../../config/env')

const { NODE_ENV, REACT_APP_ENV, PUBLIC_URL, API_URL } = process.env
const PORT = REACT_APP_ENV && REACT_APP_ENV !== Env.Local ? process.env.PORT : 8000

const app = express()

app.get('/status', (req, res) => res.status(200).send('OK'))
app.get('/', RootController)
app.use(express.static('build/client'))

app.get('*', RootController)

if (NODE_ENV !== 'test') {
  app.listen(PORT, (err?) => {
    if (err) return console.log(err)
    console.log(
      `Server listening on port ${PORT}`,
      { NODE_ENV, REACT_APP_ENV, PUBLIC_URL, API_URL },
      '\n'
    )
  })
}

export default app
