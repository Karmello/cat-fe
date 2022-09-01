import { getStore } from 'client/store'
import { toggleSnackBar } from 'client/store/actions'
import { AppSnackBarType } from 'client/utils'
import i18n from 'client/dictionary/i18n'

export default () => {
  const { t } = i18n
  const { dispatch } = getStore()

  const displayError = (err?: string) => {
    dispatch(
      toggleSnackBar(AppSnackBarType.Error, err || t('common.errors.somethingWentWrong'))
    )
  }

  const displayInfo = (info: string) => {
    dispatch(toggleSnackBar(AppSnackBarType.Info, info))
  }

  const displaySomethingWentWrongError = () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.somethingWentWrong')))
  }

  const displayRequestTimeoutError = () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.requestTimeout')))
  }

  return {
    displayError,
    displayInfo,
    displaySomethingWentWrongError,
    displayRequestTimeoutError,
  }
}
