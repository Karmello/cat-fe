import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { Divider, Image, Section } from 'ui-bb-client'
import { FormName } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { usePageStateContext } from 'client/hooks'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'
import RecoverPasswordForm from './RecoverPasswordForm/recover-password-form'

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
    <Section {...APP_SEGMENT_CONFIG[authForm]}>
      {authForm !== FormName.RegistrationForm && (
        <>
          <Divider hidden size="xs" />
          <Image
            src={getAssetUrl('cat-bot-small.jpg')}
            width="250px"
            height="250px"
            alt="logo"
            style={{ borderRadius: '50%', margin: '0 auto' }}
          />
          <Divider hidden size="l" />
        </>
      )}
      {authForm == FormName.AuthenticationForm && <LoginForm />}
      {authForm === FormName.RegistrationForm && <RegisterForm />}
      {authForm === FormName.RecoverPasswordForm && <RecoverPasswordForm />}
    </Section>
  )
}

export default AuthPage
