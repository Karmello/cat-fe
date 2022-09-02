import { AccountStatus, AppResType } from 'atw-shared/utils'

type App = {
  accountStatus: AccountStatus
  snackBar: {
    type?: AppResType
    msg?: string
    link?: {
      text: string
      href: string
    }
  }
}

export default App
