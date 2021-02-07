import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader, Grid, Divider } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import { Sex } from 'shared/utils/index'
import { MyDivider } from 'client/components/index'
import { handleError } from 'client/helpers/index'
import dict from 'dictionary/index'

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
            {dict.authPage.register.loader}
          </Loader>
          <Form onSubmit={handleSubmit}>
            <Form.Input
              name="email"
              label={dict.authPage.register.fields.email.label}
              placeholder={dict.authPage.register.fields.email.placeholder}
              value={values.email}
              onChange={onEmailChange}
              disabled={isSubmitting}
              autoComplete="new-password"
              error={handleError(errors, 'email')}
            />
            <MyDivider />
            <Form.Input
              name="username"
              label={dict.authPage.register.fields.username}
              placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
              value={values.username}
              onChange={onUsernameChange}
              disabled={isSubmitting}
              autoComplete="new-password"
              error={handleError(errors, 'username')}
            />
            <MyDivider />
            {isNew && (
              <>
                <Form.Input
                  name="password"
                  type="password"
                  label={dict.authPage.register.fields.password}
                  placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
                  value={values.password}
                  onChange={onPasswordChange}
                  disabled={isSubmitting}
                  autoComplete="off"
                  error={handleError(errors, 'password')}
                />
                <MyDivider />
              </>
            )}
            <Form.Field
              name="dateOfBirth"
              control={SemanticDatepicker}
              label={dict.authPage.register.fields.dateOfBirth.label}
              placeholder={dict.authPage.register.fields.dateOfBirth.placeholder}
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
              format={dict.authPage.register.fields.dateOfBirth.format}
              icon={false}
              error={handleError(errors, 'dateOfBirth')}
            />
            <MyDivider />
            <Form.Dropdown
              name="country"
              label={dict.authPage.register.fields.country.label}
              placeholder={dict.authPage.register.fields.country.placeholder}
              value={values.country}
              options={countries}
              onChange={onCountryChange}
              disabled={isSubmitting}
              search
              selection
              error={handleError(errors, 'country')}
            />
            <MyDivider />
            <Form.Field
              label={dict.authPage.register.fields.sex}
              error={handleError(errors, 'sex')}
              style={{ margin: 0 }}
              disabled={isSubmitting}
            />
            <Grid>
              <Grid.Row columns={2}>
                <Grid.Column width="5">
                  <Form.Checkbox
                    name="sex"
                    label={dict.common.sex.female}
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
                    label={dict.common.sex.male}
                    value={Sex.Male}
                    checked={values.sex === Sex.Male}
                    onChange={onSexChange}
                    radio
                    disabled={isSubmitting}
                  />
                </Grid.Column>
              </Grid.Row>
            </Grid>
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
              {dict.authPage.register.submit}
            </Button>
          </Form>
        </>
      )
    }}
  </Formik>
)
