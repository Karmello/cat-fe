import { Request, Response } from 'express'
import fs from 'fs'
import ReactDOMServer from 'react-dom/server'
import { createMemoryHistory } from 'history'
import { StaticRouter } from 'react-router-dom/server'
import { Provider } from 'react-redux'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { ServerStyleSheets } from '@material-ui/core/styles'

import { State } from 'client/utils'
import createStore from 'client/store'
import { App } from 'client/components'
import { getEnv } from 'client/helpers'

export default (req: Request, res: Response) => {
  const { location } = createMemoryHistory()

  const store = createStore({
    environment: getEnv(),
    configuration: {
      serverSideRendered: true,
    },
  } as State)

  const sheets = new ServerStyleSheets()

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
      },
    },
  })

  const app = ReactDOMServer.renderToString(
    sheets.collect(
      <StaticRouter location={location}>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <App />
          </QueryClientProvider>
        </Provider>
      </StaticRouter>
    )
  )

  const css = sheets.toString()

  fs.readFile('build/client/index.html', 'utf8', (err, file) => {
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
  })
}
