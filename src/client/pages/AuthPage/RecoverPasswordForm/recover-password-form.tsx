/* eslint-disable @typescript-eslint/no-extra-semi */
import { useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { EMAIL_MAX_LENGTH } from 'atw-shared/utils'
import { isEmailValid } from 'atw-shared/validation'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  handleRecoverPassword: (data: FormValues) => Promise<unknown>
  isLoading: boolean
  // regisApiErrors: RegisterFormValues
  // setRegisApiErrors: (errors: RegisterFormValues) => void
  setActiveForm: (name: 'LOGIN') => void
}

type FormValues = {
  email: string
}

const LoginForm = ({
  handleRecoverPassword,
  isLoading,
  // regisApiErrors,
  // setRegisApiErrors,
  setActiveForm,
}: Props) => {
  const { t, i18n } = useTranslation()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<FormValues, undefined, FormValues>({
    mode: 'onChange',
    defaultValues: {
      email: '',
    },
  })

  const onClearClick = () => {
    reset()
    // setRegisApiErrors(null)
  }

  const onLoginClick = () => {
    setActiveForm('LOGIN')
    window.scrollTo(0, 0)
  }

  const onCloseClick = () => {
    setActiveForm('LOGIN')
    window.scrollTo(0, 0)
  }

  // useEffect(() => {
  //   if (regisApiErrors) {
  //     Object.keys(regisApiErrors).forEach((key: keyof RegisterFormValues) => {
  //       setError(key, {
  //         message: regisApiErrors[key],
  //       })
  //     })
  //   }
  // }, [regisApiErrors, setError])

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
      />
    )
  }, [register, t])

  return (
    <Form
      onSubmit={handleSubmit(data => {
        return handleRecoverPassword(data)
      })}
    >
      <Form.Input
        control={emailInput}
        label={t('common.email.label')}
        disabled={isLoading}
        error={errors.email ? { content: errors.email.message, pointing: 'below' } : null}
      />
      <Divider hidden />
      <div className={globalStyles.centered}>
        <Button type="submit" loading={isLoading} className={globalStyles.primaryBtn}>
          {t('authPage.recover.submit')}
        </Button>
        <Button
          type="reset"
          content={t('authPage.recover.clear')}
          onClick={onClearClick}
          className={globalStyles.secondaryBtn}
          disabled={isLoading}
        />
      </div>
      <Divider hidden />
      <Divider />
      <div className={globalStyles.centered}>
        <Button
          loading={isLoading}
          className={globalStyles.secondaryBtn}
          onClick={onCloseClick}
        >
          {t('common.buttons.close')}
        </Button>
      </div>
    </Form>
  )
}

export default LoginForm
