import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import ReCAPTCHA from 'react-google-recaptcha'
import classNames from 'classnames'
import { isEmpty } from 'lodash'

import { DEFAULT_THEME, FormName, RegisterFormValues } from 'client/utils'
import { getLocalLastUserConfig, parseApiErrors } from 'client/services'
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
  setActiveForm: (name: FormName) => void
}

const RegisterForm = ({ handleRegistration, isLoading, setActiveForm }: Props) => {
  const { t, i18n } = useTranslation()

  const [apiErrors, setApiErrors] = useState(null)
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
    clearErrors,
  } = form

  const onClearClick = () => {
    reset()
    setApiErrors(null)
  }

  const onLoginClick = () => {
    setActiveForm(FormName.AuthenticationForm)
    window.scrollTo(0, 0)
  }

  const onRecaptchaChange = () => {
    setRecaptchaSelected(true)
  }

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <Form
        onSubmit={handleSubmit(data => {
          return handleRegistration({
            ...data,
            dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0],
          }).catch(err => {
            if (err?.valErr) {
              setApiErrors(parseApiErrors(err.valErr))
            }
          })
        })}
      >
        <EmailInput form={form} isLoading={isLoading} apiErrors={apiErrors} />
        <Divider hidden />
        <UsernameInput form={form} isLoading={isLoading} apiErrors={apiErrors} />
        <Divider hidden />
        <PasswordInput form={form} isLoading={isLoading} />
        <Divider hidden />
        <DateOfBirthPicker form={form} isLoading={isLoading} />
        <Divider hidden />
        <CountrySelect
          form={form}
          isLoading={isLoading}
          apiErrors={apiErrors}
          setApiErrors={setApiErrors}
        />
        <Divider hidden />
        <SexCheckbox form={form} isLoading={isLoading} />
        <Divider section />
        {/* <div className={classNames(globalStyles.centered, styles.recaptchaContainer)}>
          <ReCAPTCHA
            sitekey={recaptchaSiteKey}
            theme={currentTheme}
            hl={i18n.language}
            onChange={onRecaptchaChange}
          />
        </div>
        <Divider section /> */}
        <div className={globalStyles.centered}>
          <Button
            type="reset"
            content={t('common.buttons.clear')}
            onClick={onClearClick}
            className={globalStyles.secondaryBtn}
            disabled={isLoading || !isDirty}
          />
          <Button
            type="submit"
            loading={isLoading}
            // disabled={!recaptchaSelected || !isDirty}
            disabled={!isDirty}
            className={globalStyles.primaryBtn}
          >
            {t('common.buttons.submit')}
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
