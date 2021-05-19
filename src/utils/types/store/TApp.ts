import { AppError } from 'shared/utils/index'
import { AppSnackBarType, PageKey } from 'utils/index'

type TApp = {
  isLoading: boolean
  isMakingRequest: boolean
  currentPageKey: PageKey
  snackBar: {
    type?: AppSnackBarType
    msg?: string
  }
  error: AppError
}

export default TApp
