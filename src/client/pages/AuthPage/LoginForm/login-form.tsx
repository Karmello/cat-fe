import { useCallback } from 'react'
import { useForm } from 'react-hook-form'
// import { DevTool } from '@hookform/devtools'
import { Form, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { USERNAME_MAX_LENGTH, PASSWORD_MAX_LENGTH } from 'atw-shared/utils'
import { AuthenticationFormValues } from 'client/utils'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  handleLogin: (values: AuthenticationFormValues) => void
  isLoading: boolean
}

const LoginForm = ({ handleLogin, isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const onClearClick = () => {
    reset()
  }

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
        })}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="off"
      />
    )
  }, [register, t])

  const passwordInput = useCallback(() => {
    return (
      <input
        {...register('password', {
          required: t('common.validation.required'),
        })}
        type="password"
        maxLength={PASSWORD_MAX_LENGTH}
        autoComplete="off"
      />
    )
  }, [register, t])

  return (
    <>
      <Form
        onSubmit={handleSubmit(data => {
          return handleLogin(data)
        })}
        // loading={isLoading}
      >
        <Form.Input
          control={usernameInput}
          label={t('authPage.login.fields.username')}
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
          label={t('authPage.login.fields.password')}
          disabled={isLoading}
          error={
            errors.password
              ? { content: errors.password.message, pointing: 'below' }
              : null
          }
        />
        <Divider hidden section />
        <Button className={globalStyles.primaryBtn} type="submit" loading={isLoading}>
          {t('authPage.login.submit')}
        </Button>
        <Button
          className={globalStyles.secondaryBtn}
          type="reset"
          content={t('authPage.login.clear')}
          onClick={onClearClick}
          disabled={isLoading}
        />
      </Form>
      {/* <DevTool control={control} placement="top-left" /> */}
    </>
  )
}

export default LoginForm
