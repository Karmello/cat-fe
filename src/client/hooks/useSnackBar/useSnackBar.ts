import { AppResType } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { toggleSnackBar } from 'client/store/actions'
import i18n from 'client/dictionary/i18n'

export default () => {
  const { t } = i18n
  const { dispatch } = getStore()

  const displaySnackBar = (type: AppResType, msg: string) => {
    dispatch(toggleSnackBar(type, msg))
  }

  const displayInfo = (info: string) => {
    dispatch(toggleSnackBar(AppResType.Info, info))
  }

  const displayError = (err: string) => {
    dispatch(toggleSnackBar(AppResType.Error, err))
  }

  const displayRequestTimeoutError = () => {
    dispatch(toggleSnackBar(AppResType.Error, t('common.errors.requestTimeout')))
  }

  const displaySomethingWentWrongError = () => {
    dispatch(toggleSnackBar(AppResType.Error, t('common.errors.somethingWentWrong')))
  }

  return {
    displaySnackBar,
    displayInfo,
    displayError,
    displayRequestTimeoutError,
    displaySomethingWentWrongError,
  }
}
