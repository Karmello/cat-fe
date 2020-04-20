import React from 'react'
import ReactDOMServer from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import axios from 'axios'
import fs from 'fs'

import { App } from 'client/components/index'
import theme from 'client/render/theme'
import { ROOT_TEMPLATE_PATH } from 'utils/index'

const getFinalString = (store, data) => {
  const html = ReactDOMServer.renderToString(
    <Provider store={store}>
      <StaticRouter>
        <App theme={theme} />
      </StaticRouter>
    </Provider>
  )

  return data.replace(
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
      fs.readFile(ROOT_TEMPLATE_PATH, 'utf8', (err, data) => {
        if (err) return reject(err)
        resolve(getFinalString(store, data))
      })
    })
  }
}
