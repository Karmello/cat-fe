import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader, Message, Divider } from 'semantic-ui-react'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'shared/utils/index'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation/index'

import { MyDivider } from 'client/components/index'
import dict from 'dictionary/index'

export default ({ initialValues, onSubmit, authFormAsyncErrMsg, setAuthFormAsyncErrMsg }) => (
  <Formik
    initialValues={initialValues}
    initialErrors={initialValues}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({ values, isSubmitting, handleSubmit, setFieldError, setFieldValue, isValid }) => {
      /* istanbul ignore next */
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

      /* istanbul ignore next */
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
          <Form onSubmit={handleSubmit} error={Boolean(authFormAsyncErrMsg)}>
            {authFormAsyncErrMsg && <Message error size="small" content={authFormAsyncErrMsg} />}
            <Form.Input
              name="username"
              label={dict.authPage.login.fields.username}
              value={values.username}
              onChange={onUsernameChange}
              disabled={isSubmitting}
              autoComplete="new-password"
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
            />
            <Divider section />
            <Button
              type="submit"
              floated="right"
              color="blue"
              disabled={
                /* istanbul ignore next */
                !isValid || isSubmitting
              }
            >
              {dict.authPage.login.submit}
            </Button>
          </Form>
        </>
      )
    }}
  </Formik>
)
