import React, { useEffect } from 'react'
import { connect } from 'react-redux'
import { Form, Grid } from 'semantic-ui-react'
import { Formik } from 'formik'

import { AccountStatus } from 'shared/utils/index'
import { TStore, FormName, TBrowseQuestionsFormValues } from 'utils/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'

import Menu from './menu'
import Options from './options'

type TProps = {
  children: (setValues: (values: unknown, shouldValidate?: boolean) => void) => void
  currentAccountStatus: AccountStatus
  browseQuestionsForm: TBrowseQuestionsFormValues
  setActivePage: (pageNo: number) => void
  isLoading: boolean
  onSubmit: (values: TBrowseQuestionsFormValues) => void
}

const BrowseQuestionsForm = ({
  children,
  currentAccountStatus,
  browseQuestionsForm,
  setActivePage,
  isLoading,
  onSubmit,
}: TProps) => {
  //
  useEffect(() => {
    submitBrowseQuestionsForm()
  }, [])

  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = currentAccountStatus === AccountStatus.PAID && !filterByOtherUser

  return (
    <Formik initialValues={browseQuestionsForm} onSubmit={onSubmit} validateOnChange={false} validateOnBlur={false}>
      {({ values, handleSubmit, setFieldError, setFieldValue, setValues }) => {
        //
        children(setValues)

        return (
          <Form onSubmit={handleSubmit}>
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
