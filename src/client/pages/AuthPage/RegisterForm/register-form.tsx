import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import ReCAPTCHA from 'react-google-recaptcha'
import classNames from 'classnames'
import { isEmpty } from 'lodash'

import { DEFAULT_THEME, FormName, RegisterFormValues } from 'client/utils'
import { getLocalLastUserConfig } from 'client/services'
import { useEnvContext } from 'client/hooks'

import EmailInput from './Fields/email-input'
import UsernameInput from './Fields/username-input'
import PasswordInput from './Fields/password-input'
import DateOfBirthPicker from './Fields/date-of-birth-picker'
import CountrySelect from './Fields/country-select'
import SexCheckbox from './Fields/sex-checkbox'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './register-form.module.scss'

type Props = {
  handleRegistration: (values: RegisterFormValues) => Promise<unknown>
  isLoading: boolean
  regisApiErrors: RegisterFormValues
  setRegisApiErrors: (errors: RegisterFormValues) => void
  setActiveForm: (name: FormName) => void
}

const RegisterForm = ({
  handleRegistration,
  isLoading,
  regisApiErrors,
  setRegisApiErrors,
  setActiveForm,
}: Props) => {
  const { t, i18n } = useTranslation()

  const [recaptchaSelected, setRecaptchaSelected] = useState<boolean>(false)

  const { recaptchaSiteKey } = useEnvContext()

  const form = useForm<RegisterFormValues, undefined, RegisterFormValues>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: {
      email: '',
      username: '',
      password: '',
      dateOfBirth: null,
      country: '',
      sex: '',
    },
  })

  const {
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    setError,
  } = form

  const onClearClick = () => {
    reset()
    setRegisApiErrors(null)
  }

  const onLoginClick = () => {
    setActiveForm(FormName.AuthenticationForm)
    window.scrollTo(0, 0)
  }

  const onRecaptchaChange = () => {
    setRecaptchaSelected(true)
  }

  useEffect(() => {
    if (regisApiErrors) {
      Object.keys(regisApiErrors).forEach((key: keyof RegisterFormValues) => {
        setError(key, {
          message: t(`apiValidationErrors.${regisApiErrors[key]}`),
        })
      })
    }
  }, [t, regisApiErrors, setError])

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <Form
        onSubmit={handleSubmit(data => {
          // if (regisApiErrors) {
          //   Object.keys(regisApiErrors).forEach((key: keyof RegisterFormValues) => {
          //     setError(key, {
          //       message: t(`apiValidationErrors.${regisApiErrors[key]}`),
          //     })
          //   })
          // }
          return handleRegistration({
            ...data,
            dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0],
          })
        })}
      >
        <EmailInput form={form} isLoading={isLoading} />
        <Divider hidden />
        <UsernameInput form={form} isLoading={isLoading} />
        <Divider hidden />
        <PasswordInput form={form} isLoading={isLoading} />
        <Divider hidden />
        <DateOfBirthPicker form={form} isLoading={isLoading} />
        <Divider hidden />
        <CountrySelect
          form={form}
          isLoading={isLoading}
          regisApiErrors={regisApiErrors}
          setRegisApiErrors={setRegisApiErrors}
        />
        <Divider hidden />
        <SexCheckbox form={form} isLoading={isLoading} />
        <Divider section />
        <div className={classNames(globalStyles.centered, styles.recaptchaContainer)}>
          <ReCAPTCHA
            sitekey={recaptchaSiteKey}
            theme={currentTheme}
            hl={i18n.language}
            onChange={onRecaptchaChange}
          />
        </div>
        <Divider section />
        <div className={globalStyles.centered}>
          <Button
            type="reset"
            content={t('authPage.register.clear')}
            onClick={onClearClick}
            className={globalStyles.secondaryBtn}
            loading={isLoading}
            disabled={!isDirty || !isEmpty(errors)}
          />
          <Button
            type="submit"
            loading={isLoading}
            disabled={!recaptchaSelected}
            className={globalStyles.primaryBtn}
          >
            {t('authPage.register.submit')}
          </Button>
        </div>
      </Form>
      <Divider section />
      <div className={classNames(globalStyles.centered, globalStyles.text)}>
        {t('authPage.register.alreadyHaveAnAccount')}
      </div>
      <div className={classNames(globalStyles.centered, globalStyles.marginTop)}>
        <Button className={globalStyles.tertiaryBtn} onClick={onLoginClick}>
          {t('authPage.register.login')}
        </Button>
      </div>
    </>
  )
}

export default RegisterForm
