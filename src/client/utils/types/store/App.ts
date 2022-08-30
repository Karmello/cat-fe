import { AccountStatus } from 'atw-shared/utils'
import { AppSnackBarType, PageKey } from 'client/utils'

type App = {
  currentAccountStatus: AccountStatus
  currentPageKey: PageKey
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
