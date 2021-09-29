import { AppError, AccountStatus } from 'shared/utils/index'
import { AppSnackBarType, PageKey } from 'utils/index'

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
