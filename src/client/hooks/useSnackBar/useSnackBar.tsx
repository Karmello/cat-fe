import { toast } from 'react-toastify'

import { AppMsg } from 'atw-shared/utils'
import i18n from 'client/dictionary/i18n'

export default () => {
  const { t } = i18n

  const displaySnackBar = ({ type, text }: AppMsg) => {
    toast[type](text)
  }

  const displaySnackBarWithLink = (
    { type, text }: AppMsg,
    { linkText, href }: { linkText: string; href: string }
  ) => {
    toast[type](() => (
      <>
        <div>{text}</div>
        <a href={href} target="_blank" rel="noreferrer">
          {linkText}
        </a>
      </>
    ))
  }

  const displayRequestTimeoutError = () => {
    toast.error(t('common.errors.requestTimeout'))
  }

  const displaySomethingWentWrongError = () => {
    toast.error(t('common.errors.somethingWentWrong'))
  }

  return {
    displaySnackBar,
    displaySnackBarWithLink,
    displayRequestTimeoutError,
    displaySomethingWentWrongError,
  }
}
