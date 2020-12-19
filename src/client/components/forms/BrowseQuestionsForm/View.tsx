import React from 'react'
import { Formik } from 'formik'
import getValues from 'lodash/values'
import { Button, Form, Loader, Divider } from 'semantic-ui-react'

import { Filter, SortBy } from 'shared/utils/index'
import dict from 'client/components/dictionary'

import {
  getOnFilterChangeHandler,
  getOnSortByChangeHandler,
  getOnKeywordsChangeHandler,
  getOnKeywordsModeChangeHandler,
  getOnSubmitClickHandler,
} from './handlers'

export default ({
  onSubmit,
  remoteData,
  setActivePage,
  initialValues,
  filterByOtherUser,
  children,
}) => {
  //
  let filterOptions
  let filterValues

  if (!remoteData.user) {
    filterOptions = [dict.all]
    filterValues = [Filter.All]
  } else if (filterByOtherUser) {
    filterOptions = [dict.created]
    filterValues = [Filter.Created]
  } else {
    filterOptions = [dict.all, dict.created, dict.answered, dict.notAnswered, dict.watched]
    filterValues = [Filter.All, Filter.Created, Filter.Answered, Filter.NotAnswered, Filter.Watched]
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validateOnChange={false}
      validateOnBlur={false}
    >
      {({ values, handleSubmit, isSubmitting, setFieldError, setFieldValue }) => {
        //
        children(isSubmitting)

        return (
          <>
            <Loader indeterminate active={isSubmitting}>
              {dict.searching}
            </Loader>
            <Form onSubmit={handleSubmit}>
              <Form.Group inline>
                <label>{dict.show}</label>
                {filterOptions.map((label, i) => {
                  return (
                    <Form.Radio
                      key={i}
                      name="filter"
                      label={label}
                      value={filterValues[Number(i)]}
                      checked={values.filter === filterValues[Number(i)]}
                      onChange={getOnFilterChangeHandler(setFieldValue, setActivePage)}
                      disabled={
                        /* istanbul ignore next */
                        !remoteData.user || !remoteData.user.active || isSubmitting
                      }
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
                      value={sortValues[Number(i)]}
                      checked={values.sortBy === sortValues[Number(i)]}
                      onChange={getOnSortByChangeHandler(setFieldValue, setActivePage)}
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
                onChange={getOnKeywordsChangeHandler(setFieldValue, setFieldError)}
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
                      value={radioValues[Number(i)]}
                      checked={values.keywordsMode === radioValues[Number(i)]}
                      onChange={getOnKeywordsModeChangeHandler(setFieldValue, setActivePage)}
                      disabled={
                        /* istanbul ignore next */
                        !values.keywords || isSubmitting
                      }
                    />
                  )
                })}
              </Form.Group>
              <div style={{ height: '50px' }}>
                <Button
                  id="hiddenSearchQuestionsButton"
                  type="submit"
                  style={{ display: 'none' }}
                />
                <Button
                  type="submit"
                  floated="right"
                  color="blue"
                  disabled={isSubmitting}
                  onClick={getOnSubmitClickHandler(setActivePage)}
                >
                  {dict.search}
                </Button>
              </div>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}
