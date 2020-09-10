import React from 'react'
import { Formik } from 'formik'
import getValues from 'lodash/values'
import { Button, Form, Loader, Divider } from 'semantic-ui-react'

import { QUESTION_KEYWORDS_MAX_LENGTH, Filter } from 'shared/utils/index'
import { SortBy } from 'utils/index'
import { checkMaxLength } from 'client/validation/index'
import dict from 'client/components/dictionary'

import initialValues from './initialValues'

export default ({ onSubmit, remoteData, setActivePage }) => (
  <Formik
    initialValues={initialValues}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({ values, handleSubmit, isSubmitting, setFieldError, setFieldValue }) => (
      <>
        <Loader indeterminate active={isSubmitting}>
          {dict.searching}
        </Loader>
        <Form onSubmit={handleSubmit}>
          <Form.Group inline>
            <label>{dict.show}</label>
            {[dict.all, dict.createdByYou, dict.answeredByYou].map((label, i) => {
              const filterValues = getValues([Filter.All, Filter.CreatedByYou, Filter.EditedByYou])
              return (
                <Form.Radio
                  key={i}
                  name="filter"
                  label={label}
                  value={filterValues[i]}
                  checked={values.filter === filterValues[i]}
                  onChange={(e, { value }) => {
                    setFieldValue('filter', value)
                    setActivePage(1)
                    document.getElementById('hiddenSearchQuestionsButton').click()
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
                    setActivePage(1)
                    document.getElementById('hiddenSearchQuestionsButton').click()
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
          <Form.Group inline>
            <label>{dict.mustInclude}</label>
            {[dict.all, dict.any].map((label, i) => {
              const radioValues = getValues([Filter.All, Filter.Any])
              return (
                <Form.Radio
                  key={i}
                  name="keywordsMode"
                  label={label}
                  value={radioValues[i]}
                  checked={values.keywordsMode === radioValues[i]}
                  onChange={(e, { value }) => {
                    setFieldValue('keywordsMode', value)
                    setActivePage(1)
                    document.getElementById('hiddenSearchQuestionsButton').click()
                  }}
                  disabled={!values.keywords || isSubmitting}
                />
              )
            })}
          </Form.Group>
          <div style={{ height: '50px' }}>
            <Button id="hiddenSearchQuestionsButton" type="submit" style={{ display: 'none' }} />
            <Button
              type="submit"
              floated="right"
              color="blue"
              disabled={isSubmitting}
              onClick={() => setActivePage(1)}
            >
              {dict.search}
            </Button>
          </div>
        </Form>
      </>
    )}
  </Formik>
)
