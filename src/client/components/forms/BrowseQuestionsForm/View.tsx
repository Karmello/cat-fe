import React from 'react'
import { Formik } from 'formik'
import { Button, Form, Loader } from 'semantic-ui-react'

import { QUESTION_KEYWORDS_MAX_LENGTH } from 'shared/utils/index'
import { checkMaxLength } from 'client/validation/index'
import dict from 'client/components/dictionary'

import initialValues from './initialValues'

export default ({ onSubmit }) => (
  <Formik
    initialValues={initialValues}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldError, setFieldValue }) => (
      <>
        <Loader indeterminate active={isSubmitting}>
          {dict.submitting}
        </Loader>
        <Form onSubmit={handleSubmit}>
          <Form.Input
            name="keywords"
            label={dict.keywords}
            value={values.keywords}
            onChange={(e, { value }) => {
              const err = checkMaxLength(QUESTION_KEYWORDS_MAX_LENGTH)(value)
              setFieldError('keywords', err || undefined)
              setFieldValue('keywords', value)
            }}
            disabled={isSubmitting}
            autoComplete="new-password"
          />
          {/* <SelectControl
          name="filter"
          label={dict.form.filter.label}
          options={dict.form.filter.options}
        />
        <SelectControl
          name="sortBy"
          label={dict.form.sortBy.label}
          options={dict.form.sortBy.options}
        /> */}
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
    )}
  </Formik>
)
