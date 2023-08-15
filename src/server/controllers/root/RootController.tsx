import fs from 'fs'
import { Request, Response } from 'express'
import ReactDOMServer from 'react-dom/server'
import { createMemoryHistory } from 'history'
import { StaticRouter } from 'react-router-dom/server'
import { Provider } from 'react-redux'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

import { State } from 'client/utils'
import createStore from 'client/store'
import { App } from 'client/components'
import { AppContextProvider } from 'client/hooks'

export default (req: Request, res: Response) => {
  const { location } = createMemoryHistory()

  const store = createStore({
    environment: {
      AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
      RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY,
      DONATION_PAYMENT_LINK: process.env.DONATION_PAYMENT_LINK,
      FULL_ACCOUNT_PAYMENT_LINK: process.env.FULL_ACCOUNT_PAYMENT_LINK,
    },
    configuration: {
      serverSideRendered: true,
    },
  } as State)

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
      },
    },
  })

  const app = ReactDOMServer.renderToString(
    <StaticRouter location={location}>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <AppContextProvider>
            <App />
          </AppContextProvider>
        </QueryClientProvider>
      </Provider>
    </StaticRouter>
  )

  fs.readFile('build/client/index.html', 'utf8', (err, file) => {
    if (!err && file) {
      res.send(
        file.replace(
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
  })
}
