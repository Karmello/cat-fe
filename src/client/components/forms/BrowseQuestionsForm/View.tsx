import React from 'react'
import { Formik } from 'formik'
import getValues from 'lodash/values'
import { Button, Form, Loader, Divider } from 'semantic-ui-react'

import { QUESTION_KEYWORDS_MAX_LENGTH } from 'shared/utils/index'
import { Filter, SortBy } from 'utils/index'
import { checkMaxLength } from 'client/validation/index'
import dict from 'client/components/dictionary'

import initialValues from './initialValues'

export default ({ onSubmit, remoteData }) => (
  <Formik
    initialValues={initialValues}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({ values, handleSubmit, isSubmitting, setFieldError, setFieldValue }) => (
      <>
        <Loader indeterminate active={isSubmitting}>
          {dict.submitting}
        </Loader>
        <Form onSubmit={handleSubmit}>
          <Form.Group inline>
            <label>{dict.show}</label>
            {[dict.all, dict.createdByYou, dict.answeredByYou].map((label, i) => {
              const filterValues = getValues(Filter)
              return (
                <Form.Radio
                  key={i}
                  name="filter"
                  label={label}
                  value={filterValues[i]}
                  checked={values.filter === filterValues[i]}
                  onChange={(e, { value }) => {
                    setFieldValue('filter', value)
                  }}
                  disabled={!remoteData.user || isSubmitting}
                />
              )
            })}
          </Form.Group>
          <Divider section />
          <Form.Group inline>
            <label>{dict.sortBy}</label>
            {[dict.dateCreated, dict.mostPopular].map((label, i) => {
              const sortValues = getValues(SortBy)
              return (
                <Form.Radio
                  key={i}
                  name="sortBy"
                  label={label}
                  value={sortValues[i]}
                  checked={values.sortBy === sortValues[i]}
                  onChange={(e, { value }) => {
                    setFieldValue('sortBy', value)
                  }}
                  disabled={isSubmitting}
                />
              )
            })}
          </Form.Group>
          <Divider section />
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
          <div style={{ height: '100px' }}>
            <Button type="submit" floated="right" color="blue" disabled={isSubmitting}>
              {dict.search}
            </Button>
          </div>
        </Form>
      </>
    )}
  </Formik>
)
