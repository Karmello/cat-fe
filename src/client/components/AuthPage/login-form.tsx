import React, { useEffect, useState } from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader, Message, Divider } from 'semantic-ui-react'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'atw-shared/utils'
import { AuthenticationFormValues } from 'client/utils'
import { authenticateUserRequest } from 'client/http'
import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation'
import { MyDivider } from 'client/components'
import dict from 'client/dictionary'

type Props = {
  onAuthSuccess: () => void
  isMakingRequest: boolean
}

const initialValues = {
  username: '',
  password: '',
}

const LoginForm = ({ onAuthSuccess, isMakingRequest }: Props) => {
  //
  const [authFormAsyncErrMsg, setAuthFormAsyncErrMsg] = useState<string>('')

  const onSubmit = (values: AuthenticationFormValues) =>
    authenticateUserRequest(values)
      .then(() => onAuthSuccess())
      .catch(err => setAuthFormAsyncErrMsg(err.response.data))

  useEffect(() => setAuthFormAsyncErrMsg(''), [])

  return (
    <Formik
      initialValues={initialValues}
      initialErrors={initialValues}
      onSubmit={onSubmit}
      validateOnChange={false}
      validateOnBlur={false}
    >
      {({
        values,
        isSubmitting,
        handleSubmit,
        setFieldError,
        setFieldValue,
        isValid,
        resetForm,
      }) => {
        //
        const onClearBtnClick = () => {
          if (!isSubmitting && !isMakingRequest) {
            resetForm()
            setAuthFormAsyncErrMsg('')
          }
        }

        const onUsernameChange = (e, { value }) => {
          if (authFormAsyncErrMsg) setAuthFormAsyncErrMsg('')
          const err =
            checkPresence(value) ||
            checkAlphaChars()(value) ||
            checkMinLength(USERNAME_MIN_LENGTH)(value) ||
            checkMaxLength(USERNAME_MAX_LENGTH)(value)
          setFieldError('username', err || undefined)
          setFieldValue('username', value)
        }

        const onPasswordChange = (e, { value }) => {
          if (authFormAsyncErrMsg) setAuthFormAsyncErrMsg('')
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
              {dict.authPage.login.loader}
            </Loader>
            <Form
              onSubmit={e =>
                !isSubmitting && !isMakingRequest && isValid && handleSubmit(e)
              }
              error={Boolean(authFormAsyncErrMsg)}
            >
              {authFormAsyncErrMsg && (
                <Message error size="small" content={authFormAsyncErrMsg} />
              )}
              <Form.Input
                name="username"
                label={dict.authPage.login.fields.username}
                value={values.username}
                onChange={onUsernameChange}
                disabled={isSubmitting}
                autoComplete="new-password"
                maxLength={USERNAME_MAX_LENGTH}
              />
              <MyDivider />
              <Form.Input
                name="password"
                type="password"
                label={dict.authPage.login.fields.password}
                value={values.password}
                onChange={onPasswordChange}
                disabled={isSubmitting}
                autoComplete="off"
                maxLength={PASSWORD_MAX_LENGTH}
              />
              <Divider section />
              <Button.Group floated="right">
                <Button
                  basic
                  color="blue"
                  content={dict.authPage.login.clear}
                  onClick={e => {
                    e.preventDefault()
                    onClearBtnClick()
                  }}
                />
                <Button type="submit" floated="right" color="blue" loading={isSubmitting}>
                  {dict.authPage.login.submit}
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
