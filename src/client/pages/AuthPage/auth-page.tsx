import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { Divider, Image, Section } from '@karmello/ui-bb'
import { FormName } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { usePageStateContext } from 'client/hooks'

import { LoginView } from './LoginView'
import { RegistrationView } from './RegistrationView'
import { RecoveryView } from './RecoveryView'

const AuthPage = () => {
  const { t } = useTranslation('cat')

  const { authForm } = usePageStateContext()

  const APP_SEGMENT_CONFIG = useMemo(
    () => ({
      [FormName.AuthenticationForm]: {
        title: t('authPage.login.header'),
        iconName: 'USER_CIRCLE',
      },
      [FormName.RegistrationForm]: {
        title: t('authPage.register.header'),
        iconName: 'USER_PLUS',
      },
      [FormName.RecoverPasswordForm]: {
        title: t('authPage.recover.header'),
        iconName: 'UNLOCK',
      },
    }),
    [t]
  )

  return (
    <Section
      {...APP_SEGMENT_CONFIG[authForm]}
      scrollIntoView
      style={{ maxWidth: '450px', margin: '0 auto' }}
    >
      <Divider hidden size="xs" />
      <Image
        src={getAssetUrl('cat-bot-small.jpg')}
        width="250px"
        height="250px"
        alt="logo"
        style={{ borderRadius: '50%', margin: '0 auto' }}
      />
      <Divider hidden size="l" />
      {authForm == FormName.AuthenticationForm && <LoginView />}
      {authForm === FormName.RegistrationForm && <RegistrationView />}
      {authForm === FormName.RecoverPasswordForm && <RecoveryView />}
    </Section>
  )
}

export default AuthPage
