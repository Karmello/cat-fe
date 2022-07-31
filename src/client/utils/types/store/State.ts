import type Env from './Env'
import type App from './App'
import type Modal from './Modal'
import type Form from './Form'
import type Page from './Page'
import type ApiData from './ApiData'

type State = {
  environment?: Env
  configuration?: {
    serverSideRendered: boolean
    authToken?: string
  }
  api?: ApiData
  app?: App
  modal?: {
    [key: string]: Modal
  }
  form?: Form
  page?: Page
}

export default State
