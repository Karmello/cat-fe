import React, { useEffect } from 'react'
import { connect } from 'react-redux'
import { Form, Loader, Grid } from 'semantic-ui-react'
import { Formik } from 'formik'

import { TBrowseQuestionsFormValues, TStore, FormName } from 'utils/index'
import { getQuestionsRequest } from 'client/http/index'
import { scrollToQuestionListSection, submitBrowseQuestionsForm } from 'client/helpers/index'
import dict from 'dictionary/index'

import Menu from './Menu'
import Options from './Options'

const BrowseQuestionsForm = ({
  children,
  activePage,
  setActivePage,
  user,
  browseQuestionsForm,
}) => {
  //
  useEffect(() => {
    submitBrowseQuestionsForm()
  }, [])

  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = user && user.active && !filterByOtherUser

  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    scrollToQuestionListSection()
    return getQuestionsRequest(values, activePage)
  }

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
          <Form onSubmit={handleSubmit}>
            <Loader indeterminate active={isSubmitting}>
              {dict.browseQuestionsPage.loader}
            </Loader>
            <Grid columns={showMenu ? 1 : 2} centered stackable divided>
              {showMenu && (
                <Grid.Column width={5}>
                  <Grid centered>
                    <Grid.Column width={14}>
                      <Menu
                        values={values}
                        isSubmitting={isSubmitting}
                        setFieldValue={setFieldValue}
                        setActivePage={setActivePage}
                      />
                    </Grid.Column>
                  </Grid>
                </Grid.Column>
              )}
              <Grid.Column width={11}>
                <Grid centered>
                  <Grid.Column width={14}>
                    <Options
                      values={values}
                      isSubmitting={isSubmitting}
                      setFieldValue={setFieldValue}
                      setFieldError={setFieldError}
                      setActivePage={setActivePage}
                    />
                  </Grid.Column>
                </Grid>
              </Grid.Column>
            </Grid>
          </Form>
        )
      }}
    </Formik>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(BrowseQuestionsForm)
