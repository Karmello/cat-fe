import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Loader, Message } from 'semantic-ui-react'

import dict from 'client/components/dictionary'

export default ({ initialValues, onSubmit, authFormAsyncErrMsg }) => (
  <Formik initialValues={initialValues} onSubmit={onSubmit}>
    {({ values, isSubmitting, handleSubmit, handleChange, handleBlur }) => (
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
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
            autoComplete="new-password"
          />
          <Form.Input
            name="password"
            type="password"
            label={dict.password}
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
            autoComplete="off"
          />
          <Button type="submit" floated="right" color="blue" disabled={isSubmitting}>
            {dict.submit}
          </Button>
        </Form>
      </>
    )}
  </Formik>
)
