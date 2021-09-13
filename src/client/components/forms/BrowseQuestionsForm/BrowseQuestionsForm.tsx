import React, { useEffect } from 'react'
import { connect } from 'react-redux'
import { Form, Loader, Grid } from 'semantic-ui-react'
import { Formik } from 'formik'

import { TBrowseQuestionsFormValues, TStore, FormName, AccountStatus } from 'utils/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'
import dict from 'dictionary/index'

import Menu from './Menu'
import Options from './Options'

const BrowseQuestionsForm = ({
  children,
  currentAccountStatus,
  browseQuestionsForm,
  setActivePage,
  isLoading,
  onSubmit,
}) => {
  //
  useEffect(() => {
    submitBrowseQuestionsForm()
  }, [])

  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = currentAccountStatus === AccountStatus.PAID && !filterByOtherUser

  return (
    <Formik
      initialValues={browseQuestionsForm}
      onSubmit={onSubmit}
      validateOnChange={false}
      validateOnBlur={false}
    >
      {({ values, handleSubmit, setFieldError, setFieldValue, setValues }) => {
        //
        children(setValues)

        return (
          <Form onSubmit={handleSubmit}>
            <Loader indeterminate active={isLoading}>
              {dict.browseQuestionsPage.loader}
            </Loader>
            <Grid columns={showMenu ? 1 : 2} centered stackable divided>
              {showMenu && (
                <Grid.Column width={5}>
                  <Grid centered>
                    <Grid.Column width={14}>
                      <Menu
                        values={values}
                        isSubmitting={isLoading}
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
                      isSubmitting={isLoading}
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
  currentAccountStatus: store.app.currentAccountStatus,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(BrowseQuestionsForm)
