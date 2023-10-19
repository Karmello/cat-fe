import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FormName } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { SectionContainer, IconName, AppDivider } from 'client/ui-building-blocks'
import { AppImage } from 'client/ui-building-blocks'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'
import RecoverPasswordForm from './RecoverPasswordForm/recover-password-form'

import styles from './auth-page.module.scss'

const AuthPage = () => {
  const { t } = useTranslation()

  const [activeForm, setActiveForm] = useState<FormName>(FormName.AuthenticationForm)

  const HEADER_CONFIG = useMemo(() => {
    return {
      [FormName.AuthenticationForm]: {
        text: t('authPage.login.header'),
        iconName: 'login',
      },
      [FormName.RegistrationForm]: {
        text: t('authPage.register.header'),
        iconName: 'register',
      },
      [FormName.RecoverPasswordForm]: {
        text: t('authPage.recover.header'),
        iconName: 'recover',
      },
    } as Record<FormName, { text: string; iconName: IconName }>
  }, [t])

  return (
    <div className={styles.container}>
      <SectionContainer {...HEADER_CONFIG[activeForm]}>
        {activeForm !== FormName.RegistrationForm && (
          <>
            <AppImage
              src={getAssetUrl('logo.png')}
              width="231px"
              height="250px"
              alt="logo"
              centered
            />
            <AppDivider size="large" />
          </>
        )}
        <div className={styles.formContainer}>
          {activeForm == FormName.AuthenticationForm && (
            <LoginForm setActiveForm={setActiveForm} />
          )}
          {activeForm === FormName.RegistrationForm && (
            <RegisterForm setActiveForm={setActiveForm} />
          )}
          {activeForm === FormName.RecoverPasswordForm && (
            <RecoverPasswordForm setActiveForm={setActiveForm} />
          )}
        </div>
      </SectionContainer>
    </div>
  )
}

export default AuthPage
