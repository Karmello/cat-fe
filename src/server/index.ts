import { RootController } from 'server/controllers'

import express = require('express')
import path = require('path')

require('../../config/env')

const { NODE_ENV, NODE_PORT, REACT_APP_ENV, PUBLIC_URL } = process.env

const app = express()

app.get('^/$', RootController)

app.use(express.static(path.resolve('build/client')))

if (NODE_ENV !== 'test') {
  app.listen(NODE_PORT, err => {
    if (err) return console.log(err)
    console.log(
      `Server listening on port ${NODE_PORT}`,
      { NODE_ENV, REACT_APP_ENV, PUBLIC_URL },
      '\n'
    )
  })
}

export default app
