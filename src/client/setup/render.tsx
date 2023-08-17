import ReactDOM from 'react-dom'
import { Store } from 'redux'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'

import { State } from 'client/utils'
import createStore from 'client/store'
import { App } from 'client/components'
import { AppContextProvider, ModalDialogContextProvider } from 'client/hooks'

const parseDomInitState = (): State | null => {
  const initialStateElement = document.getElementById('initialState')
  if (!initialStateElement) return null
  return JSON.parse(decodeURIComponent(initialStateElement.innerHTML))
}

export default () => {
  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()

  let store: Store<State>

  // SSR on
  if (initialState) {
    store = createStore(initialState)
  } else {
    // SSR off
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
      environment: {},
    } as State)
  }

  ReactDOM.render(
    <Provider store={store}>
      <BrowserRouter>
        <AppContextProvider>
          <ModalDialogContextProvider>
            <App />
          </ModalDialogContextProvider>
        </AppContextProvider>
      </BrowserRouter>
    </Provider>,
    rootElement
  )
}
