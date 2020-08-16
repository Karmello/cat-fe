import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import dict from 'client/components/dictionary'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
  checkEmail,
} from 'client/validation/index'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'shared/utils/index'

export default ({
  isNew,
  initialValues,
  maxDateOfBirth,
  countries,
  apiErrors,
  setApiErrors,
  onSubmit,
}) => (
  <Formik
    initialValues={initialValues}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
    initialErrors={initialValues}
  >
    {formik => {
      //
      let {
        values,
        errors,
        isSubmitting,
        handleSubmit,
        setFieldError,
        setFieldValue,
        isValid,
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
              name="email"
              label={dict.email}
              placeholder={dict.emailExample}
              value={values.email}
              onChange={(e, { value }) => {
                setApiErrors(null)
                const err = checkPresence(value) || checkEmail(value)
                setFieldError('email', err || undefined)
                setFieldValue('email', value)
              }}
              disabled={isSubmitting}
              autoComplete="new-password"
              error={handleError('email')}
            />
            <Form.Input
              name="username"
              label={dict.username}
              placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
              value={values.username}
              onChange={(e, { value }) => {
                setApiErrors(null)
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
              error={handleError('username')}
            />
            <Form.Input
              name="password"
              type="password"
              label={dict.password}
              placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
              value={values.password}
              onChange={(e, { value }) => {
                setApiErrors(null)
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
              error={handleError('password')}
            />
            <Form.Field
              name="dateOfBirth"
              control={SemanticDatepicker}
              label={dict.dateOfBirth}
              placeholder={dict.select}
              value={values.dateOfBirth}
              maxDate={maxDateOfBirth}
              onChange={(e, { value }) => {
                setApiErrors(null)
                const err = checkPresence(value)
                setFieldError('dateOfBirth', err || undefined)
                if (value) {
                  value.setHours(-value.getTimezoneOffset() / 60)
                  setFieldValue('dateOfBirth', value)
                }
              }}
              disabled={isSubmitting}
              clearable={false}
              showToday={false}
              datePickerOnly
              format={dict.dateOfBirthFormat}
              icon={false}
              error={handleError('dateOfBirth')}
            />
            <Form.Dropdown
              name="country"
              label={dict.country}
              placeholder={dict.select}
              value={values.country}
              options={countries}
              onChange={(e, { value }) => {
                setApiErrors(null)
                const err = checkPresence(String(value))
                setFieldError('country', err || undefined)
                ;(e.target as any).name = 'country'
                setFieldValue('country', value)
              }}
              disabled={isSubmitting}
              search
              selection
              error={handleError('country')}
            />
            <Button type="submit" floated="right" color="blue" disabled={!isValid || isSubmitting}>
              {dict.submit}
            </Button>
          </Form>
        </>
      )
    }}
  </Formik>
)
