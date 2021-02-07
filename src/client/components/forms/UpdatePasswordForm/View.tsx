import React from 'react'
import { Formik } from 'formik'
import { Form, Loader, Button, Divider } from 'semantic-ui-react'

import { PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH } from 'shared/utils/index'
import { MyDivider } from 'client/components/index'
import { handleError } from 'client/helpers/index'
import dict from 'dictionary/index'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation/index'

export default ({ initialValues, initialErrors, apiErrors, setApiErrors, onSubmit }) => (
  <Formik
    initialValues={initialValues}
    initialErrors={initialErrors}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {formik => {
      //
      const {
        values,
        handleSubmit,
        setFieldValue,
        setFieldError,
        isSubmitting,
        isValid,
        dirty,
      } = formik

      let { errors } = formik

      /* istanbul ignore next */
      if (apiErrors) errors = apiErrors

      /* istanbul ignore next */
      const onCurrentPasswordChange = (e, { value }) => {
        setApiErrors(null)
        const err =
          checkPresence(value) ||
          checkAlphaChars(true)(value) ||
          checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
          checkMaxLength(PASSWORD_MAX_LENGTH)(value)
        setFieldError('currentPassword', err || undefined)
        setFieldValue('currentPassword', value)
      }

      /* istanbul ignore next */
      const onNewPasswordChange = (e, { value }) => {
        setApiErrors(null)
        const err =
          checkPresence(value) ||
          checkAlphaChars(true)(value) ||
          checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
          checkMaxLength(PASSWORD_MAX_LENGTH)(value)
        setFieldError('newPassword', err || undefined)
        setFieldValue('newPassword', value)
      }

      return (
        <>
          <Loader indeterminate active={isSubmitting}>
            {dict.settingsPage.loader}
          </Loader>
          <Form onSubmit={handleSubmit}>
            <Form.Input
              name="currentPassword"
              type="password"
              label={dict.settingsPage.password.fields.currentPassword}
              placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
              value={values.currentPassword}
              onChange={onCurrentPasswordChange}
              disabled={isSubmitting}
              autoComplete="off"
              error={handleError(errors, 'currentPassword')}
            />
            <MyDivider />
            <Form.Input
              name="newPassword"
              type="password"
              label={dict.settingsPage.password.fields.newPassword}
              placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
              value={values.newPassword}
              onChange={onNewPasswordChange}
              disabled={isSubmitting}
              autoComplete="off"
              error={handleError(errors, 'newPassword')}
            />
            <Divider section />
            <Button
              type="submit"
              floated="right"
              color="blue"
              disabled={
                /* istanbul ignore next */
                !dirty || !isValid || isSubmitting
              }
            >
              {dict.settingsPage.buttons.submit}
            </Button>
          </Form>
        </>
      )
    }}
  </Formik>
)
