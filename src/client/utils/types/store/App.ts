import { AccountStatus } from 'atw-shared/utils'
import { AppSnackBarType } from 'client/utils'

type App = {
  currentAccountStatus: AccountStatus
  snackBar: {
    type?: AppSnackBarType
    msg?: string
    link?: {
      text: string
      href: string
    }
  }
}

export default App
