/* eslint-disable @typescript-eslint/no-extra-semi */
import { useEffect, useState, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import { Form, Button, Divider, Grid } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'
import { useTranslation } from 'react-i18next'
import ReCAPTCHA from 'react-google-recaptcha'
import classNames from 'classnames'

import {
  USERNAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  PASSWORD_MIN_LENGTH,
  Sex,
  USER_MIN_DATE_OF_BIRTH,
} from 'atw-shared/utils'

import { isEmailValid, hasCredentialAllCharsValid } from 'atw-shared/validation'

import {
  DATE_PICKER_LOCALES,
  DEFAULT_THEME,
  FormName,
  RegisterFormValues,
  State,
} from 'client/utils'

import { getLocalLastUserConfig } from 'client/services'
import { useGetCountries } from 'client/api'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './register-form.module.scss'

type Props = {
  handleRegistration: (values: RegisterFormValues) => Promise<unknown>
  isLoading: boolean
  regisApiErrors: RegisterFormValues
  setRegisApiErrors: (errors: RegisterFormValues) => void
  setActiveForm: (name: FormName) => void
}

type FormValues = {
  email: string
  username: string
  password: string
  dateOfBirth: string | Date | null
  country: string
  sex: string
}

const LoginForm = ({
  handleRegistration,
  isLoading,
  regisApiErrors,
  setRegisApiErrors,
  setActiveForm,
}: Props) => {
  const { t, i18n } = useTranslation()

  const [recaptchaSelected, setRecaptchaSelected] = useState<boolean>(false)
  const [showPassword, setShowPassword] = useState<boolean>(false)

  const { RECAPTCHA_SITE_KEY } = useSelector((state: State) => state.environment)

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      if (err?.msg) {
        setRegisApiErrors({
          ...regisApiErrors,
          country: t(`apiMsgs.${err.msg.code}`),
        })
      }
    },
  })

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<FormValues, undefined, FormValues>({
    mode: 'onChange',
    defaultValues: {
      email: '',
      username: '',
      password: '',
      dateOfBirth: null,
      country: '',
      sex: '',
    },
  })

  const onClearClick = () => {
    reset()
    setRegisApiErrors(null)
  }

  const onLoginClick = () => {
    setActiveForm(FormName.AuthenticationForm)
    window.scrollTo(0, 0)
  }

  const onShowPasswordIconClick = useCallback(() => {
    setShowPassword(!showPassword)
  }, [showPassword])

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

  const emailInput = useCallback(() => {
    return (
      <input
        {...register('email', {
          required: t('common.validation.required'),
          validate: value => isEmailValid(value) || t('common.validation.invalid'),
        })}
        placeholder={t('common.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
        autoComplete="off"
        type="email"
      />
    )
  }, [register, t])

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
          minLength: {
            value: USERNAME_MIN_LENGTH,
            message: t('common.validation.minLength', { min: USERNAME_MIN_LENGTH }),
          },
          maxLength: {
            value: USERNAME_MAX_LENGTH,
            message: t('common.validation.maxLength', { max: USERNAME_MAX_LENGTH }),
          },
          validate: value =>
            hasCredentialAllCharsValid(value) || t('common.validation.invalidChars'),
        })}
        placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="off"
      />
    )
  }, [register, t])

  const passwordInput = useCallback(() => {
    return (
      <div className={globalStyles.passwordInput}>
        <input
          {...register('password', {
            required: t('common.validation.required'),
            minLength: {
              value: PASSWORD_MIN_LENGTH,
              message: t('common.validation.minLength', { min: PASSWORD_MIN_LENGTH }),
            },
            maxLength: {
              value: PASSWORD_MAX_LENGTH,
              message: t('common.validation.maxLength', { max: PASSWORD_MAX_LENGTH }),
            },
            validate: value =>
              hasCredentialAllCharsValid(value, true) ||
              t('common.validation.invalidChars'),
          })}
          type={!showPassword && 'password'}
          placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
          maxLength={PASSWORD_MAX_LENGTH}
          autoComplete="off"
        />
        <i
          className={showPassword ? 'eye slash icon' : 'eye icon'}
          onClick={onShowPasswordIconClick}
        />
      </div>
    )
  }, [register, t, showPassword, onShowPasswordIconClick])

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <Form
        onSubmit={handleSubmit(data => {
          return handleRegistration({
            ...data,
            dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0],
          })
        })}
      >
        <Form.Input
          control={emailInput}
          label={t('common.email.label')}
          disabled={isLoading}
          error={
            errors.email ? { content: errors.email.message, pointing: 'below' } : null
          }
        />
        <Divider hidden />
        <Form.Input
          control={usernameInput}
          label={t('authPage.register.fields.username')}
          disabled={isLoading}
          error={
            errors.username
              ? { content: errors.username.message, pointing: 'below' }
              : null
          }
        />
        <Divider hidden />
        <Form.Input
          control={passwordInput}
          label={t('authPage.register.fields.password')}
          disabled={isLoading}
          error={
            errors.password
              ? { content: errors.password.message, pointing: 'below' }
              : null
          }
        />
        <Divider hidden />
        <Controller
          control={control}
          name="dateOfBirth"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { name, value, ref, onChange } }) => {
            return (
              <Form.Field
                control={() => (
                  <SemanticDatepicker
                    name={name}
                    ref={ref}
                    onChange={(e, data) => {
                      if (e) {
                        const date = data.value as Date
                        if (date) {
                          date.setHours(-new Date(date).getTimezoneOffset() / 60)
                          ;(e.target as HTMLInputElement).value = date.toString()
                        } else {
                          ;(e.target as HTMLInputElement).value = null
                        }
                        onChange(e)
                      }
                    }}
                    value={value ? new Date(value) : null}
                    format={t('authPage.register.fields.dateOfBirth.format')}
                    placeholder={t('authPage.register.fields.dateOfBirth.placeholder')}
                    minDate={new Date(USER_MIN_DATE_OF_BIRTH)}
                    maxDate={new Date()}
                    autoComplete="off"
                    locale={DATE_PICKER_LOCALES[i18n.language]}
                    showToday={false}
                    inverted={currentTheme === 'dark'}
                    clearIcon={null}
                  />
                )}
                label={t('authPage.register.fields.dateOfBirth.label')}
                disabled={isLoading}
                error={
                  errors.dateOfBirth
                    ? { content: errors.dateOfBirth.message, pointing: 'below' }
                    : null
                }
              />
            )
          }}
        />
        <Divider hidden />
        <Controller
          control={control}
          name="country"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { value, onChange } }) => {
            return (
              <Form.Dropdown
                label={t('authPage.register.fields.country.label')}
                placeholder={t('authPage.register.fields.country.placeholder')}
                value={value}
                options={countries ? countries[i18n.language.toLowerCase()] : []}
                onChange={(e, data) => {
                  if (e) {
                    ;(e.target as HTMLInputElement).value = String(data.value)
                    onChange(e)
                  }
                }}
                search
                selection
                loading={isLoadingCountries}
                disabled={isLoading}
                error={
                  errors.country
                    ? { content: errors.country.message, pointing: 'below' }
                    : null
                }
              />
            )
          }}
        />
        <Divider hidden />
        <Controller
          control={control}
          name="sex"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { value, onChange } }) => {
            return (
              <>
                <Form.Field
                  label={t('authPage.register.fields.sex')}
                  style={{ margin: 0 }}
                  disabled={isLoading}
                  error={
                    errors.sex ? { content: errors.sex.message, pointing: 'below' } : null
                  }
                />
                <Grid>
                  <Grid.Row columns={2}>
                    <Grid.Column width="5">
                      <Form.Checkbox
                        name="sex"
                        label={t('common.sex.female')}
                        value={Sex.Female}
                        checked={value === Sex.Female}
                        onChange={(e, data) => {
                          if (e) {
                            ;(e.target as HTMLInputElement).value = data.value as Sex
                            onChange(e)
                          }
                        }}
                        radio
                        disabled={isLoading}
                      />
                    </Grid.Column>
                    <Grid.Column width="5">
                      <Form.Checkbox
                        name="sex"
                        label={t('common.sex.male')}
                        value={Sex.Male}
                        checked={value === Sex.Male}
                        onChange={(e, data) => {
                          if (e) {
                            ;(e.target as HTMLInputElement).value = data.value as Sex
                            onChange(e)
                          }
                        }}
                        radio
                        disabled={isLoading}
                      />
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </>
            )
          }}
        />
        <Divider hidden />
        <div className={classNames(globalStyles.centered, styles.recaptchaContainer)}>
          <ReCAPTCHA
            sitekey={RECAPTCHA_SITE_KEY}
            theme={currentTheme}
            hl={i18n.language}
            onChange={onRecaptchaChange}
          />
        </div>
        <Divider hidden />
        <div className={globalStyles.centered}>
          <Button
            type="submit"
            loading={isLoading}
            disabled={!recaptchaSelected}
            className={globalStyles.primaryBtn}
          >
            {t('authPage.register.submit')}
          </Button>
          <Button
            type="reset"
            content={t('authPage.register.clear')}
            onClick={onClearClick}
            className={globalStyles.secondaryBtn}
            disabled={isLoading}
          />
        </div>
      </Form>
      <Divider section />
      <div className={classNames(globalStyles.centered, globalStyles.text)}>
        {t('authPage.register.alreadyHaveAnAccount')}
      </div>
      <div className={classNames(globalStyles.centered, globalStyles.marginTop)}>
        <Button className={globalStyles.secondaryBtn} onClick={onLoginClick}>
          {t('authPage.register.login')}
        </Button>
      </div>
    </>
  )
}

export default LoginForm
