import fs from 'fs'
import { Request, Response } from 'express'
import ReactDOMServer from 'react-dom/server'
import { createMemoryHistory } from 'history'
import { StaticRouter } from 'react-router-dom/server'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

import { App } from 'client/components'
import { AppContextProvider } from 'client/hooks'

export default (req: Request, res: Response) => {
  const { location } = createMemoryHistory()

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
      <QueryClientProvider client={queryClient}>
        <AppContextProvider>
          <App />
        </AppContextProvider>
      </QueryClientProvider>
    </StaticRouter>
  )

  const env = {
    AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
    RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY,
    DONATION_PAYMENT_LINK: process.env.DONATION_PAYMENT_LINK,
    FULL_ACCOUNT_PAYMENT_LINK: process.env.FULL_ACCOUNT_PAYMENT_LINK,
  }

  fs.readFile('build/client/index.html', 'utf8', (err, file) => {
    if (!err && file) {
      res.send(
        file.replace(
          '<div id="root"></div>',
          `
            <div id="root">${app}</div>
            <div id="env" style="display:none">
              ${encodeURIComponent(JSON.stringify(env))}
            </div>
          `
        )
      )
    } else {
      return res.status(404).end(JSON.stringify(err))
    }
  })
}
