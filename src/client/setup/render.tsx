import ReactDOM from 'react-dom'
import { BrowserRouter } from 'react-router-dom'

import { App } from 'client/components'
import { AppContextProvider, ModalDialogContextProvider } from 'client/hooks'

export default () => {
  const rootElement = document.getElementById('root')

  ReactDOM.render(
    <BrowserRouter>
      <AppContextProvider>
        <ModalDialogContextProvider>
          <App />
        </ModalDialogContextProvider>
      </AppContextProvider>
    </BrowserRouter>,
    rootElement
  )
}
