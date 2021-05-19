import React from 'react'
import { Provider } from 'react-redux'
import { Router } from 'react-router-dom'

import { App } from 'client/components'

export default (history, store) => (
  <Provider store={store}>
    <Router history={history}>
      <App />
    </Router>
  </Provider>
)
