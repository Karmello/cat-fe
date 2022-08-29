import { AppError, AccountStatus } from 'atw-shared/utils'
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
  error: AppError
}

export default App
