import { Request, Response } from 'express'
import ReactDOMServer from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { createMemoryHistory } from 'history'
import { ChunkExtractor } from '@loadable/server'
import fs from 'fs'

import {
  EnvContextProvider,
  AppContextProvider,
  ModalDialogContextProvider,
} from 'client/hooks'

import { App } from 'client/components'

export default (req: Request, res: Response) => {
  const { location } = createMemoryHistory()

  const env = {
    AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
    RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY,
    DONATION_PAYMENT_LINK: process.env.DONATION_PAYMENT_LINK,
    FULL_ACCOUNT_PAYMENT_LINK: process.env.FULL_ACCOUNT_PAYMENT_LINK,
  }

  const extractor = new ChunkExtractor({ statsFile: 'build/client/loadable-stats.json' })

  const jsx = extractor.collectChunks(
    <StaticRouter location={location}>
      <EnvContextProvider
        awsBucketUrl={env.AWS_BUCKET_URL}
        recaptchaSiteKey={env.RECAPTCHA_SITE_KEY}
        donationPaymentLink={env.DONATION_PAYMENT_LINK}
        fullAccountPaymentLink={env.FULL_ACCOUNT_PAYMENT_LINK}
      >
        <AppContextProvider>
          <ModalDialogContextProvider>
            <App />
          </ModalDialogContextProvider>
        </AppContextProvider>
      </EnvContextProvider>
    </StaticRouter>
  )

  const app = ReactDOMServer.renderToString(jsx)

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
