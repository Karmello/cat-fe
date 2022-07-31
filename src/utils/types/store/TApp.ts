import { AppError, AccountStatus } from 'atw-shared/utils'
import { AppSnackBarType, PageKey } from 'utils'

type TApp = {
  isLoading: boolean
  isMakingRequest: boolean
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

export default TApp
