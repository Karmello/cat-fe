import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import dict from 'client/components/dictionary'
import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'shared/utils/index'

export default ({ isNew, initialValues, countries, apiErrors, validate, onSubmit }) => (
  <Formik
    initialValues={initialValues}
    validate={validate}
    onSubmit={onSubmit}
    validateOnBlur={false}
  >
    {({
      values,
      errors,
      isSubmitting,
      handleSubmit,
      handleChange,
      handleBlur,
      submitCount,
      setFieldValue,
    }) => {
      //
      if (apiErrors) errors = apiErrors

      const handleError = (fieldName: string) =>
        submitCount > 0 && errors[fieldName]
          ? { content: errors[fieldName], pointing: 'below' }
          : undefined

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
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              autoComplete="new-password"
              error={handleError('email')}
            />
            <Form.Input
              name="username"
              label={dict.username}
              placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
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
              onChange={handleChange}
              onBlur={handleBlur}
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
              onChange={(e, data) => {
                if (data.value.getTimezoneOffset) {
                  data.value.setHours(-data.value.getTimezoneOffset() / 60)
                  setFieldValue('dateOfBirth', data.value)
                }
              }}
              disabled={isSubmitting}
              clearable={false}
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
              onChange={(e, data) => {
                ;(e.target as any).name = 'country'
                setFieldValue('country', data.value)
              }}
              onBlur={e => {
                ;(e.target as any).name = 'country'
                handleBlur(e)
              }}
              disabled={isSubmitting}
              search
              selection
              error={handleError('country')}
            />
            <Button type="submit" floated="right" color="blue" disabled={isSubmitting}>
              {dict.submit}
            </Button>
          </Form>
        </>
      )
    }}
  </Formik>
)
