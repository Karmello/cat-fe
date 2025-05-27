import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ReCAPTCHA from 'react-google-recaptcha'

import {
  Button,
  Divider,
  FlexContainer,
  Form,
  FormFields,
  FormField,
  MessageBox,
  Paragraph,
} from '@karmello/ui-bb'

import {
  Filter,
  Sex,
  EMAIL_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  ValidationErrorCode,
} from 'cat-shared/utils'

import { DEFAULT_THEME, FormName } from 'client/utils'
import { useEnvContext, useAppContext, usePageStateContext, usePage } from 'client/hooks'
import { useGetCountries, useRegisterUser } from 'client/api'

import {
  getLocalLastUserConfig,
  parseApiErrors,
  startUserSocket,
  displayFormValidationError,
} from 'client/services'

import styles from './register-form.module.scss'

const RegisterForm = () => {
  const { t, i18n } = useTranslation('cat')

  const [apiErrors, setApiErrors] = useState(null)
  const [recaptchaSelected, setRecaptchaSelected] = useState<boolean>(false)

  const { setAuthUser } = useAppContext()
  const { recaptchaSiteKey } = useEnvContext()
  const { navigateTo } = usePage()

  const {
    setBrowseQuestionsPageState,
    setRedirectQuestionId,
    redirectQuestionId,
    setAuthForm,
    setRandomizerCategory,
  } = usePageStateContext()

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    // onError: err => {
    //   if (err?.msg) {
    //     setError('country', {
    //       message: t(`apiMsgs.${err.msg.code}`),
    //     })
    //     displaySnackBar(err.msg)
    //   }
    // },
  })

  const { mutateAsync: register, isLoading: isRegistering } = useRegisterUser({
    onSuccess: data => {
      if (data.user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, filter: Filter.Answered }))
      }

      setAuthUser(data.user)
      startUserSocket(data.user._id.toString())
      setRandomizerCategory('any')

      if (redirectQuestionId) {
        navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        setRedirectQuestionId(null)
      } else {
        navigateTo({ path: '/profile', query: { _id: data.user._id.toString() } })
      }
    },
    onError: err => {
      if (err.valErr) {
        Object.keys(err.valErr).forEach(fieldName => {
          displayFormValidationError(
            fieldName,
            null,
            err.valErr[fieldName].message as ValidationErrorCode
          )
        })
      }
    },
  })

  const onLoginClick = () => {
    setAuthForm(FormName.AuthenticationForm)
    window.scrollTo(0, 0)
  }

  const onRecaptchaChange = () => {
    setRecaptchaSelected(!recaptchaSelected)
  }

  // const handleSubmit = handleSubmit(
  //   data => {
  //     return register({
  //       ...data,
  //       dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0],
  //     }).catch(err => {
  //       if (err?.valErr) {
  //         setApiErrors(parseApiErrors(err.valErr))
  //       }
  //     })
  //   },
  //   errors => {
  //     if (errors) {
  //       Object.keys(errors).forEach(fieldName => {
  //         displayFormValidationError(fieldName, errors[fieldName].message)
  //       })
  //     }
  //   }
  // )

  const handleSubmit = form => {
    const values = form.getValues()
    return register({
      ...values,
      dateOfBirth: new Date(values.dateOfBirth).toISOString().split('T')[0],
    }).catch(err => {
      if (err?.valErr) {
        setApiErrors(parseApiErrors(err.valErr))
      }
    })
  }

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <MessageBox color="transparent">
        {t('authPage.register.info.description')}
      </MessageBox>
      <Divider hidden />
      <Form
        config={{
          defaultValues: {
            email: '',
            username: '',
            password: '',
            dateOfBirth: { year: '', month: '', day: '' },
            country: '',
            sex: '',
          },
        }}
        handleSubmit={handleSubmit}
        loading={isRegistering}
      >
        {({ formContext: { reset }, loading }) => {
          const onClearClick = () => {
            reset()
            setApiErrors(null)
          }

          return (
            <>
              <FormFields>
                <FormField
                  name="email"
                  label={t('common.email.label')}
                  info={t('authPage.register.email.info')}
                  inputProps={{
                    width: '100%',
                    placeholder: t('common.email.placeholder'),
                  }}
                  validation={{
                    required: true,
                    type: 'email',
                    maxLength: EMAIL_MAX_LENGTH,
                  }}
                  disabled={loading}
                />
                <FormField
                  name="username"
                  label={t('common.username.label')}
                  inputProps={{
                    width: '100%',
                    placeholder: `${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`,
                  }}
                  validation={{
                    required: true,
                    type: 'username',
                    minLength: USERNAME_MIN_LENGTH,
                    maxLength: USERNAME_MAX_LENGTH,
                  }}
                  disabled={loading}
                />
                <FormField
                  name="password"
                  label={t('common.password.password')}
                  info={t('authPage.register.password.info')}
                  inputProps={{
                    width: '100%',
                    type: 'password',
                    placeholder: `${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`,
                    autoComplete: 'new-password',
                  }}
                  validation={{
                    required: true,
                    type: 'password',
                    minLength: PASSWORD_MIN_LENGTH,
                    maxLength: PASSWORD_MAX_LENGTH,
                  }}
                  disabled={loading}
                />
                <FormField
                  name="dateOfBirth"
                  label={t('common.dateOfBirth.label')}
                  datePickerProps={{
                    width: '100%',
                  }}
                  validation={{
                    required: true,
                  }}
                  disabled={loading}
                />
                <FormField
                  name="country"
                  label={t('common.country.label')}
                  autoCompleteProps={{
                    width: '100%',
                    options: countries ? countries[i18n.language.toLowerCase()] : [],
                  }}
                  validation={{
                    required: true,
                  }}
                  disabled={isLoadingCountries || loading}
                />
                <FormField
                  name="sex"
                  label={t('common.sex.label')}
                  checkBoxGroupProps={{
                    options: [
                      { value: Sex.Female, text: t('common.sex.female') },
                      { value: Sex.Male, text: t('common.sex.male') },
                    ],
                  }}
                  validation={{
                    required: true,
                  }}
                  disabled={loading}
                />
                {/* <div className={styles.recaptchaContainer}>
                  <ReCAPTCHA
                    sitekey={recaptchaSiteKey}
                    theme={currentTheme}
                    hl={i18n.language}
                    onChange={onRecaptchaChange}
                  />
                </div> */}
              </FormFields>
              <Divider size="l" micro hidden />
              <FlexContainer rowGapSize="xs" columnGapSize="xs" verticalOnMobile>
                <Button
                  color="info"
                  type="submit"
                  loading={isRegistering}
                  // disabled={!recaptchaSelected}
                >
                  {t('common.buttons.createAnAccount')}
                </Button>
                <Button simple onClick={onClearClick} disabled={isRegistering}>
                  {t('common.buttons.clear')}
                </Button>
              </FlexContainer>
            </>
          )
        }}
      </Form>
      <Divider size="s" hidden />
      <Divider size="s" />
      <Paragraph size="s" style={{ textAlign: 'center' }}>
        {t('authPage.register.alreadyHaveAnAccount')}
      </Paragraph>
      <Divider hidden size="xs" />
      <FlexContainer style={{ justifyContent: 'center' }}>
        <Button size="s" color="info" onClick={onLoginClick}>
          {t('authPage.register.login')}
        </Button>
      </FlexContainer>
    </>
  )
}

export default RegisterForm
