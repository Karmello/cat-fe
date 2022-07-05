import { Request, Response } from 'express'
import fs from 'fs'
import React from 'react'
import ReactDOMServer from '@hot-loader/react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ServerStyleSheets } from '@material-ui/core/styles'

import { AppEnv } from 'shared/utils/index'
import createStore from 'client/store/index'
import { App } from 'client/components/index'
import { getEnv } from 'client/helpers/index'

const { APP_ENV } = process.env

export default (req: Request, res: Response) => {
  const store = createStore({
    environment: getEnv(),
    configuration: {
      serverSideRendered: true,
    },
  })

  const sheets = new ServerStyleSheets()

  const app = ReactDOMServer.renderToString(
    sheets.collect(
      <Provider store={store}>
        <StaticRouter>
          <App />
        </StaticRouter>
      </Provider>
    )
  )

  const css = sheets.toString()

  fs.readFile(
    APP_ENV !== AppEnv.Local ? 'client/index.html' : 'build/client/index.html',
    'utf8',
    (err, file) => {
      if (!err && file) {
        res.send(
          file
            .replace(
              '<style id="jss-server-side"></style>',
              `<style id="jss-server-side">${css}</style>`
            )
            .replace(
              '<div id="root"></div>',
              `
            <div id="root">${app}</div>
            <div id="initialState" style="display:none">
              ${encodeURIComponent(JSON.stringify(store.getState()))}
            </div>
          `
            )
        )
      } else {
        return res.status(404).end(JSON.stringify(err))
      }
    }
  )
}
