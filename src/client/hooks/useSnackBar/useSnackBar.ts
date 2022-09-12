import { useDispatch } from 'react-redux'

import { AppMsg, AppMsgType } from 'atw-shared/utils'
import { toggleSnackBar } from 'client/store/actions'
import i18n from 'client/dictionary/i18n'

export default () => {
  const { t } = i18n
  const dispatch = useDispatch()

  const displaySnackBar = ({ type, text }: AppMsg) => {
    dispatch(toggleSnackBar(type, text))
  }

  const displayInfo = (info: string) => {
    dispatch(toggleSnackBar(AppMsgType.Info, info))
  }

  const displayError = (err: string) => {
    dispatch(toggleSnackBar(AppMsgType.Error, err))
  }

  const displayRequestTimeoutError = () => {
    dispatch(toggleSnackBar(AppMsgType.Error, t('common.errors.requestTimeout')))
  }

  const displaySomethingWentWrongError = () => {
    dispatch(toggleSnackBar(AppMsgType.Error, t('common.errors.somethingWentWrong')))
  }

  return {
    displaySnackBar,
    displayInfo,
    displayError,
    displayRequestTimeoutError,
    displaySomethingWentWrongError,
  }
}
