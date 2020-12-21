import React from 'react'
import { Formik } from 'formik'
import getValues from 'lodash/values'
import { Button, Form, Loader, Icon, Divider } from 'semantic-ui-react'

import { Filter, SortBy } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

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
  let filterIcons

  if (!remoteData.user) {
    filterOptions = [dict.browseQuestionsPage.fields.filter.all]
    filterValues = [Filter.All]
  } else if (filterByOtherUser) {
    filterOptions = [dict.browseQuestionsPage.fields.filter.created]
    filterValues = [Filter.Created]
  } else {
    filterOptions = [
      dict.browseQuestionsPage.fields.filter.all,
      dict.browseQuestionsPage.fields.filter.created,
      dict.browseQuestionsPage.fields.filter.answered,
      dict.browseQuestionsPage.fields.filter.notAnswered,
      dict.browseQuestionsPage.fields.filter.watched,
    ]
    filterValues = [Filter.All, Filter.Created, Filter.Answered, Filter.NotAnswered, Filter.Watched]
    filterIcons = [null, APP_ICONS.created, APP_ICONS.answered, null, APP_ICONS.watched]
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
              {dict.browseQuestionsPage.loader}
            </Loader>
            <Form onSubmit={handleSubmit}>
              <Form.Group inline>
                {filterOptions.map((label, i) => (
                  <div style={{ marginBottom: '3px' }}>
                    <Button
                      key={i}
                      basic
                      color={values.filter !== filterValues[Number(i)] ? undefined : 'blue'}
                      onClick={() =>
                        getOnFilterChangeHandler(
                          setFieldValue,
                          setActivePage,
                          filterValues[Number(i)]
                        )
                      }
                      disabled={
                        /* istanbul ignore next */
                        !remoteData.user ||
                        !remoteData.user.active ||
                        isSubmitting ||
                        filterByOtherUser
                      }
                    >
                      <div style={{ display: 'flex' }}>
                        {filterIcons && filterIcons[i] && (
                          <div style={{ marginRight: '3px' }}>
                            <Icon {...filterIcons[i]} />
                          </div>
                        )}
                        <div>{label}</div>
                      </div>
                    </Button>
                  </div>
                ))}
              </Form.Group>
              <Form.Group inline>
                <label>{dict.browseQuestionsPage.fields.sort.label}</label>
                {[
                  dict.browseQuestionsPage.fields.sort.dateCreated,
                  dict.browseQuestionsPage.fields.sort.mostPopular,
                ].map((label, i) => {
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
              <Form.Input
                name="keywords"
                label={dict.browseQuestionsPage.fields.keywords}
                value={values.keywords}
                onChange={getOnKeywordsChangeHandler(setFieldValue, setFieldError)}
                disabled={isSubmitting}
                autoComplete="new-password"
              />
              <Form.Group inline>
                <label>{dict.browseQuestionsPage.fields.mustInclude.label}</label>
                {[
                  dict.browseQuestionsPage.fields.mustInclude.options.all,
                  dict.browseQuestionsPage.fields.mustInclude.options.any,
                ].map((label, i) => {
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
                <Divider />
                <Button
                  type="submit"
                  floated="right"
                  color="blue"
                  disabled={isSubmitting}
                  onClick={getOnSubmitClickHandler(setActivePage)}
                >
                  {dict.browseQuestionsPage.buttons.search}
                </Button>
              </div>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}
