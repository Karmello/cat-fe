import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FormName } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { SectionContainer } from 'client/ui-building-blocks'

import LoginForm from './LoginForm/login-form'
import RegisterForm from './RegisterForm/register-form'
import RecoverPasswordForm from './RecoverPasswordForm/recover-password-form'

import styles from './auth-page.module.scss'

const AuthPage = () => {
  const { t } = useTranslation()

  const [activeForm, setActiveForm] = useState<FormName>(FormName.AuthenticationForm)

  const sectionContainerConfig = useMemo(() => {
    return {
      [FormName.AuthenticationForm]: {
        iconName: 'user circle',
        title: t('authPage.login.header'),
      },
      [FormName.RegistrationForm]: {
        iconName: 'user plus',
        title: t('authPage.register.header'),
      },
      [FormName.RecoverPasswordForm]: {
        iconName: 'unlock',
        title: t('authPage.recover.header'),
      },
    }
  }, [t])

  return (
    <div className={styles.container}>
      <SectionContainer {...sectionContainerConfig[activeForm]}>
        {activeForm !== FormName.RegistrationForm && (
          <div className={styles.imageContainer}>
            <img src={getAssetUrl('logo.png')} alt="logo" width="231px" height="250px" />
          </div>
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
