import React from 'react'
import { Formik } from 'formik'
import { Form, Loader, Button } from 'semantic-ui-react'

import { PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH } from 'shared/utils/index'
import dict from 'client/components/dictionary'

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
      let {
        values,
        errors,
        handleSubmit,
        setFieldValue,
        setFieldError,
        isSubmitting,
        isValid,
        dirty,
      } = formik

      if (apiErrors) errors = apiErrors

      const handleError = (fieldName: string) =>
        errors[fieldName] ? { content: errors[fieldName], pointing: 'below' } : undefined

      return (
        <>
          <Loader indeterminate active={isSubmitting}>
            {dict.submitting}
          </Loader>
          <Form onSubmit={handleSubmit}>
            <Form.Input
              name="currentPassword"
              type="password"
              label={dict.currentPassword}
              placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
              value={values.currentPassword}
              onChange={(e, { value }) => {
                setApiErrors(null)
                const err =
                  checkPresence(value) ||
                  checkAlphaChars(true)(value) ||
                  checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
                  checkMaxLength(PASSWORD_MAX_LENGTH)(value)
                setFieldError('currentPassword', err || undefined)
                setFieldValue('currentPassword', value)
              }}
              disabled={isSubmitting}
              autoComplete="off"
              error={handleError('currentPassword')}
            />
            <Form.Input
              name="newPassword"
              type="password"
              label={dict.newPassword}
              placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
              value={values.newPassword}
              onChange={(e, { value }) => {
                setApiErrors(null)
                const err =
                  checkPresence(value) ||
                  checkAlphaChars(true)(value) ||
                  checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
                  checkMaxLength(PASSWORD_MAX_LENGTH)(value)
                setFieldError('newPassword', err || undefined)
                setFieldValue('newPassword', value)
              }}
              disabled={isSubmitting}
              autoComplete="off"
              error={handleError('newPassword')}
            />
            <Button
              type="submit"
              floated="right"
              color="blue"
              disabled={!dirty || !isValid || isSubmitting}
            >
              {dict.submit}
            </Button>
          </Form>
        </>
      )
    }}
  </Formik>
)
