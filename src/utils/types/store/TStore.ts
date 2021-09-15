import type TEnv from './TEnv'
import type TApp from './TApp'
import type TModal from './TModal'
import type TForm from './TForm'
import type TPage from './TPage'
import type TRemoteData from './TRemoteData'

type TStore = {
  environment?: TEnv
  configuration?: {
    serverSideRendered: boolean
    authToken?: string
  }
  app?: TApp
  modal?: {
    [key: string]: TModal
  }
  form?: TForm
  page?: TPage
  remoteData?: TRemoteData
}

export default TStore
