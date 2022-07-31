import type Env from './Env'
import type App from './App'
import type Modal from './Modal'
import type Form from './Form'
import type Page from './Page'
import type RemoteData from './RemoteData'

type Store = {
  environment?: Env
  configuration?: {
    serverSideRendered: boolean
    authToken?: string
  }
  app?: App
  modal?: {
    [key: string]: Modal
  }
  form?: Form
  page?: Page
  remoteData?: RemoteData
}

export default Store
