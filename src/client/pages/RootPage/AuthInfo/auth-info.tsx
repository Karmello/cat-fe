import { useTranslation } from 'react-i18next'

import { AppDivider, AppParagraph } from 'client/ui-building-blocks'
import { useAppContext } from 'client/hooks'
import { formatUsername } from 'client/helpers'

const AuthInfo = () => {
  const { t } = useTranslation()

  const { authUser } = useAppContext()

  const text = authUser
    ? t('rootPage.topBar.loggedInAs') + ' ' + formatUsername(authUser.username)
    : t('rootPage.topBar.loggedOut')

  return (
    <>
      <AppDivider size="small" />
      <AppParagraph text={text} centered size="small" />
      <AppDivider size="small" />
    </>
  )
}

export default AuthInfo
