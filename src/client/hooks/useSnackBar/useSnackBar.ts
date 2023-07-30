import { toast } from 'react-toastify'

import { AppMsg } from 'atw-shared/utils'
import i18n from 'client/dictionary/i18n'

export default () => {
  const { t } = i18n

  const displaySnackBar = ({ type, text }: AppMsg) => {
    toast.success(text)
  }

  const displayRequestTimeoutError = () => {
    toast.error(t('common.errors.requestTimeout'))
  }

  const displaySomethingWentWrongError = () => {
    toast.error(t('common.errors.somethingWentWrong'))
  }

  return {
    displaySnackBar,
    displayRequestTimeoutError,
    displaySomethingWentWrongError,
  }
}
