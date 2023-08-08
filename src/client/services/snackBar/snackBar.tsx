import { toast } from 'react-toastify'
import { Button } from 'semantic-ui-react'

import { AppMsg } from 'atw-shared/utils'
import i18n from 'client/dictionary/i18n'

import globalStyles from 'src/client/styles/globals.module.scss'

const { t } = i18n

export const displaySnackBar = ({ code, type, text }: AppMsg) => {
  if (code) {
    toast[type](t(`apiMsgs.${code}`))
  } else {
    toast[type](text)
  }
}

export const displaySnackBarWithLink = (
  { type, text }: AppMsg,
  { linkText, href }: { linkText: string; href: string }
) => {
  toast[type](() => (
    <>
      <span>{text}</span>
      <Button
        content={linkText}
        onClick={() => window.open(href, '_blank')}
        className={globalStyles.whiteBtn}
      />
    </>
  ))
}

export const displayRequestTimeoutError = () => {
  toast.error(t('common.errors.requestTimeout'))
}

export const displaySomethingWentWrongError = () => {
  toast.error(t('common.errors.somethingWentWrong'))
}
