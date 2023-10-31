import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FormName } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { IconName, AppDivider, AppSegment } from 'client/ui-building-blocks'
import { AppImage } from 'client/ui-building-blocks'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'
import RecoverPasswordForm from './RecoverPasswordForm/recover-password-form'

import styles from './auth-page.module.scss'

const AuthPage = () => {
  const { t } = useTranslation()

  const [activeForm, setActiveForm] = useState<FormName>(FormName.AuthenticationForm)

  const APP_SEGMENT_CONFIG = useMemo(() => {
    return {
      [FormName.AuthenticationForm]: {
        headerText: t('authPage.login.header'),
        headerIconName: 'login',
      },
      [FormName.RegistrationForm]: {
        headerText: t('authPage.register.header'),
        headerIconName: 'register',
      },
      [FormName.RecoverPasswordForm]: {
        headerText: t('authPage.recover.header'),
        headerIconName: 'recover',
      },
    } as Record<FormName, { headerText: string; headerIconName: IconName }>
  }, [t])

  return (
    <div className={styles.container}>
      <AppSegment {...APP_SEGMENT_CONFIG[activeForm]}>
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
      </AppSegment>
    </div>
  )
}

export default AuthPage
