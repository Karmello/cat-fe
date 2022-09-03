import { AccountStatus, AppMsgType } from 'atw-shared/utils'

type App = {
  accountStatus: AccountStatus
  snackBar: {
    type?: AppMsgType
    msg?: string
    link?: {
      text: string
      href: string
    }
  }
}

export default App
