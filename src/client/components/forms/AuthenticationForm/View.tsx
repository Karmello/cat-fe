import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader, Message } from 'semantic-ui-react'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation/index'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'shared/utils/index'

import dict from 'client/components/dictionary'

export default ({ initialValues, onSubmit, authFormAsyncErrMsg, setAuthFormAsyncErrMsg }) => (
  <Formik
    initialValues={initialValues}
    initialErrors={initialValues}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({ values, isSubmitting, handleSubmit, setFieldError, setFieldValue, isValid }) => (
      <>
        <Loader indeterminate active={isSubmitting}>
          {dict.submitting}
        </Loader>
        <Form onSubmit={handleSubmit} error={Boolean(authFormAsyncErrMsg)}>
          {authFormAsyncErrMsg && <Message error size="small" content={authFormAsyncErrMsg} />}
          <Form.Input
            name="username"
            label={dict.username}
            value={values.username}
            onChange={(e, { value }) => {
              if (authFormAsyncErrMsg) setAuthFormAsyncErrMsg('')
              const err =
                checkPresence(value) ||
                checkAlphaChars()(value) ||
                checkMinLength(USERNAME_MIN_LENGTH)(value) ||
                checkMaxLength(USERNAME_MAX_LENGTH)(value)
              setFieldError('username', err || undefined)
              setFieldValue('username', value)
            }}
            disabled={isSubmitting}
            autoComplete="new-password"
          />
          <Form.Input
            name="password"
            type="password"
            label={dict.password}
            value={values.password}
            onChange={(e, { value }) => {
              if (authFormAsyncErrMsg) setAuthFormAsyncErrMsg('')
              const err =
                checkPresence(value) ||
                checkAlphaChars(true)(value) ||
                checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
                checkMaxLength(PASSWORD_MAX_LENGTH)(value)
              setFieldError('password', err || undefined)
              setFieldValue('password', value)
            }}
            disabled={isSubmitting}
            autoComplete="off"
          />
          <Button type="submit" floated="right" color="blue" disabled={!isValid || isSubmitting}>
            {dict.submit}
          </Button>
        </Form>
      </>
    )}
  </Formik>
)
