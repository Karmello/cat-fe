import { getStore } from 'client/store'
import { toggleSnackBar } from 'client/store/actions'
import { AppSnackBarType } from 'client/utils'
import i18n from 'client/dictionary/i18n'

export default () => {
  const { t } = i18n
  const { dispatch } = getStore()

  const displayInfo = (info: string) => {
    dispatch(toggleSnackBar(AppSnackBarType.Info, info))
  }

  const displayError = (err: string) => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, err))
  }

  const displayRequestTimeoutError = () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.requestTimeout')))
  }

  const displaySomethingWentWrongError = () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.somethingWentWrong')))
  }

  return {
    displayInfo,
    displayError,
    displayRequestTimeoutError,
    displaySomethingWentWrongError,
  }
}
