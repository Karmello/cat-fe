import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader, Grid } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import { Sex } from 'shared/utils/index'
import { handleError } from 'client/helpers/index'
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
  initialErrors,
  maxDateOfBirth,
  countries,
  apiErrors,
  setApiErrors,
  onSubmit,
}) => (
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
        isSubmitting,
        handleSubmit,
        setFieldError,
        setFieldValue,
        dirty,
        isValid,
      } = formik

      let { errors } = formik

      /* istanbul ignore next */
      if (apiErrors) errors = apiErrors

      /* istanbul ignore next */
      const onEmailChange = (e, { value }) => {
        setApiErrors(null)
        const err = checkPresence(value) || checkEmail(value)
        setFieldError('email', err || undefined)
        setFieldValue('email', value)
      }

      /* istanbul ignore next */
      const onUsernameChange = (e, { value }) => {
        setApiErrors(null)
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
        setApiErrors(null)
        const err =
          checkPresence(value) ||
          checkAlphaChars(true)(value) ||
          checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
          checkMaxLength(PASSWORD_MAX_LENGTH)(value)
        setFieldError('password', err || undefined)
        setFieldValue('password', value)
      }

      /* istanbul ignore next */
      const onDateOfBirthChange = (e, { value }) => {
        setApiErrors(null)
        const err = checkPresence(value)
        setFieldError('dateOfBirth', err || undefined)
        if (value) {
          value.setHours(-value.getTimezoneOffset() / 60)
          setFieldValue('dateOfBirth', value.toISOString().substring(0, 10))
        }
      }

      /* istanbul ignore next */
      const onCountryChange = (e, { value }) => {
        setApiErrors(null)
        const err = checkPresence(String(value))
        setFieldError('country', err || undefined)
        ;(e.target as any).name = 'country'
        setFieldValue('country', value)
      }

      /* istanbul ignore next */
      const onSexChange = (e, { value }) => {
        setApiErrors(null)
        const err = checkPresence(String(value))
        setFieldError('sex', err || undefined)
        ;(e.target as any).name = 'sex'
        setFieldValue('sex', value)
      }

      return (
        <>
          <Loader indeterminate active={isSubmitting}>
            {dict.saving}
          </Loader>
          <Form onSubmit={handleSubmit}>
            <Form.Input
              name="email"
              label={dict.email}
              placeholder={dict.emailExample}
              value={values.email}
              onChange={onEmailChange}
              disabled={isSubmitting}
              autoComplete="new-password"
              error={handleError(errors, 'email')}
            />
            <Form.Input
              name="username"
              label={dict.username}
              placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
              value={values.username}
              onChange={onUsernameChange}
              disabled={isSubmitting}
              autoComplete="new-password"
              error={handleError(errors, 'username')}
            />
            {isNew && (
              <Form.Input
                name="password"
                type="password"
                label={dict.password}
                placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
                value={values.password}
                onChange={onPasswordChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'password')}
              />
            )}
            <Form.Field
              name="dateOfBirth"
              control={SemanticDatepicker}
              label={dict.dateOfBirth}
              placeholder={dict.select}
              value={
                /* istanbul ignore next */
                values.dateOfBirth ? new Date(values.dateOfBirth) : ''
              }
              maxDate={maxDateOfBirth}
              onChange={onDateOfBirthChange}
              disabled={isSubmitting}
              clearable={false}
              showToday={false}
              datePickerOnly
              format={dict.dateOfBirthFormat}
              icon={false}
              error={handleError(errors, 'dateOfBirth')}
            />
            <Form.Dropdown
              name="country"
              label={dict.country}
              placeholder={dict.select}
              value={values.country}
              options={countries}
              onChange={onCountryChange}
              disabled={isSubmitting}
              search
              selection
              error={handleError(errors, 'country')}
            />
            <Form.Field label={dict.sex} error={handleError(errors, 'sex')} />
            <Grid stackable>
              <Grid.Row columns={2}>
                <Grid.Column width="5">
                  <Form.Checkbox
                    name="sex"
                    label={dict.female}
                    value={Sex.Female}
                    checked={values.sex === Sex.Female}
                    onChange={onSexChange}
                    radio
                    disabled={isSubmitting}
                  />
                </Grid.Column>
                <Grid.Column width="5">
                  <Form.Checkbox
                    name="sex"
                    label={dict.male}
                    value={Sex.Male}
                    checked={values.sex === Sex.Male}
                    onChange={onSexChange}
                    radio
                    disabled={isSubmitting}
                  />
                </Grid.Column>
              </Grid.Row>
            </Grid>
            <Button
              type="submit"
              floated="right"
              color="blue"
              disabled={
                /* istanbul ignore next */
                !dirty || !isValid || isSubmitting
              }
            >
              {dict.submit}
            </Button>
          </Form>
        </>
      )
    }}
  </Formik>
)
