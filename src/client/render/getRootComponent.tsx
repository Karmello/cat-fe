import React from 'react'
import { Provider } from 'react-redux'
import { Router, StaticRouter } from 'react-router-dom'

import { App } from 'client/components'
import theme from './theme'

export default (history, store) => {
  if (history) {
    return (
      <Provider store={store}>
        <Router history={history}>
          <App theme={theme} />
        </Router>
      </Provider>
    )
  } else {
    return (
      <Provider store={store}>
        <StaticRouter>
          <App theme={theme} />
        </StaticRouter>
      </Provider>
    )
  }
}
