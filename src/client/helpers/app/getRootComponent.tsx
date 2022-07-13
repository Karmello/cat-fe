import React from 'react'
import { Provider } from 'react-redux'
import { Router } from 'react-router-dom'

import { App } from 'client/components'

const getRootComponent = (history, store) => (
  <Provider store={store}>
    <Router history={history}>
      <App />
    </Router>
  </Provider>
)

export default getRootComponent
