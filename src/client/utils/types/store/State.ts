import type Env from './Env'
import type App from './App'
import type Modal from './Modal'
import type Page from './Page'
import type ApiData from './ApiData'

type State = {
  environment?: Env
  configuration?: {
    serverSideRendered: boolean
  }
  api?: ApiData
  app?: App
  modal?: {
    [key: string]: Modal
  }
  page?: Page
}

export default State
