import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import ReCAPTCHA from 'react-google-recaptcha'
import classNames from 'classnames'

import { Filter } from 'atw-shared/utils'
import { DEFAULT_THEME, FormName, RegisterFormValues } from 'client/utils'
import { getLocalLastUserConfig, parseApiErrors, startUserSocket } from 'client/services'
import { useEnvContext, useAppContext, usePage } from 'client/hooks'
import { useRegisterUser } from 'client/api'

import EmailInput from './Fields/email-input'
import UsernameInput from './Fields/username-input'
import PasswordInput from './Fields/password-input'
import DateOfBirthPicker from './Fields/date-of-birth-picker'
import CountrySelect from './Fields/country-select'
import SexCheckbox from './Fields/sex-checkbox'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './register-form.module.scss'

type Props = {
  setActiveForm: (name: FormName) => void
}

const RegisterForm = ({ setActiveForm }: Props) => {
  const { t, i18n } = useTranslation()

  const [apiErrors, setApiErrors] = useState(null)
  const [recaptchaSelected, setRecaptchaSelected] = useState<boolean>(false)

  const {
    setBrowseQuestionsPageState,
    setAuthUser,
    setRedirectQuestionId,
    redirectQuestionId,
  } = useAppContext()

  const { recaptchaSiteKey } = useEnvContext()
  const { navigateTo } = usePage()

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
    formState: { isDirty },
    reset,
  } = form

  const { mutateAsync: register, isLoading: isRegistering } = useRegisterUser({
    onSuccess: data => {
      if (data.user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, tabKey: Filter.NotAnswered }))
      }

      setAuthUser(data.user)
      startUserSocket(data.user._id.toString())

      if (redirectQuestionId) {
        navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        setRedirectQuestionId(null)
      } else {
        navigateTo({ path: '/profile?_id=' + data.user._id })
      }
    },
  })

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

  const onSubmit = handleSubmit(data => {
    return register({
      ...data,
      dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0],
    }).catch(err => {
      if (err?.valErr) {
        setApiErrors(parseApiErrors(err.valErr))
      }
    })
  })

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <Form onSubmit={onSubmit}>
        <EmailInput form={form} isLoading={isRegistering} apiErrors={apiErrors} />
        <Divider hidden />
        <UsernameInput form={form} isLoading={isRegistering} apiErrors={apiErrors} />
        <Divider hidden />
        <PasswordInput form={form} isLoading={isRegistering} />
        <Divider hidden />
        <DateOfBirthPicker form={form} isLoading={isRegistering} />
        <Divider hidden />
        <CountrySelect
          form={form}
          isLoading={isRegistering}
          apiErrors={apiErrors}
          setApiErrors={setApiErrors}
        />
        <Divider hidden />
        <SexCheckbox form={form} isLoading={isRegistering} />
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
            content={t('common.buttons.clear')}
            onClick={onClearClick}
            className={globalStyles.secondaryBtn}
            disabled={isRegistering || !isDirty}
          />
          <Button
            type="submit"
            loading={isRegistering}
            disabled={!recaptchaSelected || !isDirty}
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
