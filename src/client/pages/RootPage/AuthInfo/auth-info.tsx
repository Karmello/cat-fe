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
      <AppDivider size="S" />
      <AppParagraph text={text} centered size="S" />
      <AppDivider size="S" />
    </>
  )
}

export default AuthInfo
