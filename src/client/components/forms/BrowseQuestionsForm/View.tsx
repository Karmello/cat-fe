import React from 'react'
import { Formik } from 'formik'
import getValues from 'lodash/values'
import { Button, Form, Loader, Icon, Grid, Divider } from 'semantic-ui-react'

import { Filter, SortBy } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

import {
  onFilterChangeHandler,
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
  const filterConfig = [
    {
      filter: Filter.All,
      label: dict.browseQuestionsPage.fields.filter.all,
      icon: APP_ICONS.all,
      disabled: filterByOtherUser,
    },
    {
      filter: Filter.Created,
      label: dict.browseQuestionsPage.fields.filter.created,
      icon: APP_ICONS.created,
      disabled: !remoteData.user || !remoteData.user.active,
    },
    {
      filter: Filter.Answered,
      label: dict.browseQuestionsPage.fields.filter.answered,
      icon: APP_ICONS.answered,
      disabled: !remoteData.user || !remoteData.user.active || filterByOtherUser,
    },
    {
      filter: Filter.NotAnswered,
      label: dict.browseQuestionsPage.fields.filter.notAnswered,
      icon: APP_ICONS.notAnswered,
      disabled: !remoteData.user || !remoteData.user.active || filterByOtherUser,
    },
    {
      filter: Filter.Watched,
      label: dict.browseQuestionsPage.fields.filter.watched,
      icon: APP_ICONS.watched,
      disabled: !remoteData.user || !remoteData.user.active || filterByOtherUser,
    },
  ]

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
              <Grid columns={2} centered>
                <Grid.Column width={5}>
                  <Button.Group vertical basic>
                    {filterConfig.map(({ filter, label, icon, disabled }, i) => (
                      <Button
                        key={i}
                        basic
                        color={values.filter !== filter ? undefined : 'blue'}
                        onClick={() => onFilterChangeHandler(setFieldValue, setActivePage, filter)}
                        disabled={
                          /* istanbul ignore next */
                          isSubmitting || disabled
                        }
                      >
                        <div style={{ display: 'flex' }}>
                          {icon && (
                            <div style={{ marginRight: '3px' }}>
                              <Icon {...icon} />
                            </div>
                          )}
                          <div>{label}</div>
                        </div>
                      </Button>
                    ))}
                  </Button.Group>
                </Grid.Column>
                <Grid.Column width={11}>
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
                  <Divider />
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
                      {dict.browseQuestionsPage.buttons.search}
                    </Button>
                  </div>
                </Grid.Column>
              </Grid>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}
