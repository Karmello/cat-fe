import React from 'react'
import { Formik } from 'formik'
import getValues from 'lodash/values'
import { Button, Form, Loader, Icon, Grid, Divider, Header } from 'semantic-ui-react'

import { Filter, SortBy } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

import styles from 'client/styles.module.css'

import {
  onFilterChangeHandler,
  getOnSortByChangeHandler,
  getOnKeywordsClearClickHandler,
  getOnKeywordsChangeHandler,
  getOnKeywordsModeChangeHandler,
  getOnSubmitClickHandler,
} from './handlers'

export default ({ onSubmit, remoteData, setActivePage, browseQuestionsForm, children }) => {
  //
  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)

  const filterConfig = [
    {
      filter: Filter.All,
      label: dict.browseQuestionsPage.fields.filter.all,
      icon: APP_ICONS.all,
      disabled: filterByOtherUser,
    },
    {
      filter: Filter.NotAnswered,
      label: dict.browseQuestionsPage.fields.filter.notAnswered,
      icon: APP_ICONS.notAnswered,
      disabled: !remoteData.user || !remoteData.user.active || filterByOtherUser,
    },
    {
      filter: Filter.Answered,
      label: dict.browseQuestionsPage.fields.filter.answered,
      icon: APP_ICONS.answered,
      disabled: !remoteData.user || !remoteData.user.active || filterByOtherUser,
    },
    {
      filter: Filter.Created,
      label: dict.browseQuestionsPage.fields.filter.created,
      icon: APP_ICONS.created,
      disabled: !remoteData.user || !remoteData.user.active,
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
      initialValues={browseQuestionsForm}
      onSubmit={onSubmit}
      validateOnChange={false}
      validateOnBlur={false}
    >
      {({ values, handleSubmit, isSubmitting, setFieldError, setFieldValue, setValues }) => {
        //
        children(isSubmitting, setValues)

        return (
          <>
            <Form onSubmit={handleSubmit}>
              <Loader indeterminate active={isSubmitting}>
                {dict.browseQuestionsPage.loader}
              </Loader>
              <Grid columns={2} centered stackable divided>
                <Grid.Column width={5}>
                  <Grid centered>
                    <Grid.Column width={14}>
                      <div className={styles.fluidMenu}>
                        {filterConfig.map(({ filter, label, icon, disabled }, i) => (
                          <div key={i} className={styles.fluidMenuItem}>
                            <Button
                              key={i}
                              basic
                              fluid
                              color={values.filter !== filter ? undefined : 'blue'}
                              content={label}
                              icon={<Icon {...icon} />}
                              onClick={() =>
                                onFilterChangeHandler(setFieldValue, setActivePage, filter)
                              }
                              disabled={
                                /* istanbul ignore next */
                                isSubmitting || disabled
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </Grid.Column>
                  </Grid>
                </Grid.Column>
                <Grid.Column width={11}>
                  <Grid centered>
                    <Grid.Column width={14}>
                      <div
                        style={{ display: 'flex', alignItems: 'flex-end', marginBottom: '15px' }}
                      >
                        <div style={{ flex: 1 }}>
                          <Form.Input
                            name="keywords"
                            label={dict.browseQuestionsPage.fields.keywords}
                            value={values.keywords}
                            onChange={getOnKeywordsChangeHandler(setFieldValue, setFieldError)}
                            disabled={isSubmitting}
                            autoComplete="new-password"
                          />
                        </div>
                        <div style={{ marginLeft: '5px' }}>
                          <Button
                            type="button"
                            basic
                            disabled={isSubmitting || !values.keywords}
                            onClick={getOnKeywordsClearClickHandler(setFieldValue, setActivePage)}
                            style={{ height: '38px' }}
                          >
                            {dict.browseQuestionsPage.buttons.clear}
                          </Button>
                        </div>
                      </div>
                      <Form.Group inline>
                        <Header
                          as="label"
                          disabled={!values.keywords || isSubmitting}
                          content={dict.browseQuestionsPage.fields.mustInclude.label}
                        />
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
                              onChange={getOnKeywordsModeChangeHandler(
                                setFieldValue,
                                setActivePage
                              )}
                              disabled={
                                /* istanbul ignore next */
                                !values.keywords || isSubmitting
                              }
                            />
                          )
                        })}
                      </Form.Group>
                      <Divider section />
                      <Form.Group inline>
                        <Header
                          as="label"
                          disabled={isSubmitting}
                          content={dict.browseQuestionsPage.fields.sort.label}
                        />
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
                      <Divider section />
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
                    </Grid.Column>
                  </Grid>
                </Grid.Column>
              </Grid>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}
