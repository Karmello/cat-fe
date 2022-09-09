import { useEffect, useCallback } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { DevTool } from '@hookform/devtools'
import { Form, Button, Divider } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'
import { useTranslation } from 'react-i18next'

import {
  USERNAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  PASSWORD_MIN_LENGTH,
} from 'atw-shared/utils'

import { RegisterFormValues } from 'client/utils'
import { useDate } from 'client/hooks'
import { useGetCountries } from 'client/api'

type Props = {
  handleRegistration: (values: RegisterFormValues) => Promise<unknown>
  regisApiErrors: RegisterFormValues
  setRegisApiErrors: (errors: RegisterFormValues) => void
}

const LoginForm = ({ handleRegistration, regisApiErrors, setRegisApiErrors }: Props) => {
  const { t } = useTranslation()
  const { getNewUserMaxDateOfBirth } = useDate()

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      if (err?.msg) {
        setRegisApiErrors({
          ...regisApiErrors,
          country: err.msg.text,
        })
      }
    },
  })

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm({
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
  }

  useEffect(() => {
    if (regisApiErrors) {
      Object.keys(regisApiErrors).forEach((key: any) => {
        setError(key, {
          message: regisApiErrors[key],
        })
      })
    }
  }, [regisApiErrors])

  const emailInput = useCallback(() => {
    return (
      <input
        {...register('email', {
          required: t('common.validation.required'),
        })}
        placeholder={t('authPage.register.fields.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
      />
    )
  }, [])

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
        })}
        placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
        maxLength={USERNAME_MAX_LENGTH}
      />
    )
  }, [])

  const passwordInput = useCallback(() => {
    return (
      <input
        {...register('password', {
          required: t('common.validation.required'),
        })}
        type="password"
        placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
        maxLength={PASSWORD_MAX_LENGTH}
      />
    )
  }, [])

  return (
    <>
      <Form
        onSubmit={handleSubmit(data => {
          return handleRegistration(data)
        })}
        loading={isSubmitting}
      >
        <Form.Input
          control={emailInput}
          label={t('authPage.register.fields.email.label')}
          error={
            errors.email ? { content: errors.email.message, pointing: 'below' } : null
          }
        />
        <Divider hidden />
        <Form.Input
          control={usernameInput}
          label={t('authPage.register.fields.username')}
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
            const control = useCallback(
              () => (
                <SemanticDatepicker
                  name={name}
                  ref={ref}
                  onChange={(e, data) => {
                    if (e) {
                      ;(e.target as any).value = data.value
                      onChange(e)
                    }
                  }}
                  value={value ? new Date(value) : null}
                  format={t('authPage.register.fields.dateOfBirth.format')}
                  placeholder={t('authPage.register.fields.dateOfBirth.placeholder')}
                  maxDate={getNewUserMaxDateOfBirth()}
                  showToday={false}
                  datePickerOnly
                />
              ),
              [value]
            )

            return (
              <Form.Field
                control={control}
                label={t('authPage.register.fields.dateOfBirth.label')}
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
          render={({ field: { name, value, ref, onChange } }) => {
            return (
              <Form.Dropdown
                label={t('authPage.register.fields.country.label')}
                placeholder={t('authPage.register.fields.country.placeholder')}
                value={value}
                options={countries || []}
                onChange={(e, data) => {
                  if (e) {
                    ;(e.target as any).value = data.value
                    onChange(e)
                  }
                }}
                search
                selection
                clearable
                loading={isLoadingCountries}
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
        <Button.Group floated="right">
          <Button
            type="reset"
            basic
            color="blue"
            content={t('authPage.register.clear')}
            onClick={onClearClick}
          />
          <Button
            type="submit"
            color="blue"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {t('authPage.register.submit')}
          </Button>
        </Button.Group>
      </Form>
      <DevTool control={control} placement="top-left" />
    </>
  )
}

export default LoginForm
