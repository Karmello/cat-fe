import { AppError } from 'shared/utils/index'
import { AppSnackBarType, PageKey, AccountStatus } from 'utils/index'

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
