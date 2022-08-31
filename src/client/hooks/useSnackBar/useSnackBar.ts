import { getStore } from 'client/store'
import { toggleSnackBar } from 'client/store/actions'
import { AppSnackBarType } from 'client/utils'
import i18n from 'client/dictionary/i18n'

export default () => {
  const { t } = i18n
  const { dispatch } = getStore()

  const displayCustomError = (err: string) => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, err))
  }

  const displayCustomInfo = (info: string) => {
    dispatch(toggleSnackBar(AppSnackBarType.Info, info))
  }

  const displaySomethingWentWrongError = () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.somethingWentWrong')))
  }

  const displayNoSuchUserError = () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.noSuchUser')))
  }

  const displayRequestTimeoutError = () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.requestTimeout')))
  }

  return {
    displayCustomError,
    displayCustomInfo,
    displaySomethingWentWrongError,
    displayNoSuchUserError,
    displayRequestTimeoutError,
  }
}
