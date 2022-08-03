import { Store } from 'redux'
import { Provider } from 'react-redux'
import { Router } from 'react-router-dom'
import { History } from 'history'

import { State } from 'client/utils'
import { App } from 'client/components'

const getRootComponent = (history: History, store: Store<State>) => (
  <Provider store={store}>
    <Router history={history}>
      <App />
    </Router>
  </Provider>
)

export default getRootComponent
