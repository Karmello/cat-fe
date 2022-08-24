import { useTranslation } from 'react-i18next'
import { Formik } from 'formik'
import { Form, Button, Loader, Message, Divider } from 'semantic-ui-react'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'atw-shared/utils'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation'

import { AuthenticationFormValues } from 'client/utils'
import { handleError } from 'client/helpers'

type Props = {
  handleLogin: (values: AuthenticationFormValues) => void
  loginApiError: string
  setLoginApiError: (error: string) => void
}

const LoginForm = ({ handleLogin, loginApiError, setLoginApiError }: Props) => {
  const { t } = useTranslation()

  return (
    <Formik
      initialValues={{ username: '', password: '' }}
      initialErrors={{ username: '', password: '' }}
      onSubmit={handleLogin}
      validateOnChange={false}
      validateOnBlur={false}
    >
      {({
        values,
        errors,
        isSubmitting,
        handleSubmit,
        setFieldError,
        setFieldValue,
        isValid,
        resetForm,
      }) => {
        const onClearBtnClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
          e.preventDefault()
          if (!isSubmitting) {
            resetForm()
            setLoginApiError('')
          }
        }

        const onUsernameChange = (e: React.ChangeEvent<HTMLInputElement>, { value }) => {
          if (loginApiError) setLoginApiError('')
          const err =
            checkPresence(value) ||
            checkAlphaChars()(value) ||
            checkMinLength(USERNAME_MIN_LENGTH)(value) ||
            checkMaxLength(USERNAME_MAX_LENGTH)(value)
          setFieldError('username', err || undefined)
          setFieldValue('username', value)
        }

        const onPasswordChange = (e: React.ChangeEvent<HTMLInputElement>, { value }) => {
          if (loginApiError) setLoginApiError('')
          const err =
            checkPresence(value) ||
            checkAlphaChars(true)(value) ||
            checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
            checkMaxLength(PASSWORD_MAX_LENGTH)(value)
          setFieldError('password', err || undefined)
          setFieldValue('password', value)
        }

        return (
          <>
            <Loader indeterminate active={isSubmitting}>
              {t('authPage.login.loader')}
            </Loader>
            <Form
              onSubmit={e => !isSubmitting && isValid && handleSubmit(e)}
              error={Boolean(loginApiError)}
            >
              {loginApiError && <Message error size="small" content={loginApiError} />}
              <Form.Input
                name="username"
                label={t('authPage.login.fields.username')}
                value={values.username}
                onChange={onUsernameChange}
                disabled={isSubmitting}
                autoComplete="new-password"
                error={handleError(errors, 'username')}
                maxLength={USERNAME_MAX_LENGTH}
              />
              <Divider hidden />
              <Form.Input
                name="password"
                type="password"
                label={t('authPage.login.fields.password')}
                value={values.password}
                onChange={onPasswordChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'password')}
                maxLength={PASSWORD_MAX_LENGTH}
              />
              <Divider section />
              <Button.Group floated="right">
                <Button
                  basic
                  color="blue"
                  content={t('authPage.login.clear')}
                  onClick={onClearBtnClick}
                />
                <Button type="submit" floated="right" color="blue" loading={isSubmitting}>
                  {t('authPage.login.submit')}
                </Button>
              </Button.Group>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}

export default LoginForm
