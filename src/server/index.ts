import express from 'express'
import path from 'path'

import { RootController } from 'server/controllers'
import { Env } from 'shared/utils/index'

require('../../config/env')

const { NODE_ENV, REACT_APP_ENV, PUBLIC_URL } = process.env

const PORT = REACT_APP_ENV && REACT_APP_ENV !== Env.Local ? process.env.PORT : 8000
const app = express()

app.get('^/$', RootController)

app.use(express.static(path.resolve('build/client')))

if (NODE_ENV !== 'test') {
  app.listen(PORT, (err?) => {
    if (err) return console.log(err)
    console.log(`Server listening on port ${PORT}`, { NODE_ENV, REACT_APP_ENV, PUBLIC_URL }, '\n')
  })
}

export default app
