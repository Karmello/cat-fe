import fs from 'fs'
import path from 'path'

import React from 'react'
import ReactDOMServer from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import axios from 'axios'
import { ServerStyleSheets } from '@material-ui/core/styles'

import { App } from 'client/components/index'
import theme from 'client/render/theme'
import { ROOT_TEMPLATE_PATH } from 'utils/index'

const getFinalString = (store, data) => {
  //
  const sheets = new ServerStyleSheets()

  const html = ReactDOMServer.renderToString(
    sheets.collect(
      <Provider store={store}>
        <StaticRouter>
          <App theme={theme} />
        </StaticRouter>
      </Provider>
    )
  )

  const css = sheets.toString()

  return data
    .replace('<style id="jss-server-side"></style>', `<style id="jss-server-side">${css}</style>`)
    .replace(
      '<div id="root"></div>',
      `
      <div id="root">${html}</div>
      <div id="initialState" style="display:none">
        ${encodeURIComponent(JSON.stringify(store.getState()))}
      </div>
    `
    )
}

export default store => {
  const { PUBLIC_URL } = process.env
  if (PUBLIC_URL) {
    // when in local env, getting template with http req
    return new Promise((resolve, reject) => {
      axios
        .get(PUBLIC_URL)
        .then(res => {
          resolve(getFinalString(store, res.data))
        })
        .catch(reject)
    })
  } else {
    // otherwise, reading template from file
    return new Promise((resolve, reject) => {
      fs.readFile(path.resolve(ROOT_TEMPLATE_PATH), 'utf8', (err, data) => {
        if (err) return reject(err)
        resolve(getFinalString(store, data))
      })
    })
  }
}
