import React, { useEffect } from 'react'
import { Form, Grid } from 'semantic-ui-react'
import { Formik, FormikProps } from 'formik'

import { AccountStatus } from 'shared/utils/index'
import { FormName, TBrowseQuestionsFormValues } from 'utils/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'
import { useStoreData } from 'client/hooks'

import Menu from './menu'
import Options from './options'

type TProps = {
  onSubmit: (values: TBrowseQuestionsFormValues) => void
}

const BrowseQuestionsForm = ({ onSubmit }: TProps) => {
  //
  const {
    app: { currentAccountStatus },
    form,
  } = useStoreData()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  useEffect(() => {
    submitBrowseQuestionsForm()
  }, [])

  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = currentAccountStatus === AccountStatus.PAID && !filterByOtherUser

  return (
    <Formik initialValues={browseQuestionsForm} onSubmit={onSubmit} validateOnChange={false} validateOnBlur={false}>
      {(formikProps: FormikProps<TBrowseQuestionsFormValues>) => {
        //
        const { handleSubmit } = formikProps

        return (
          <Form onSubmit={handleSubmit}>
            <Grid columns={showMenu ? 1 : 2} centered stackable divided>
              {showMenu && (
                <Grid.Column width={5}>
                  <Grid centered>
                    <Grid.Column width={14}>
                      <Menu formikProps={formikProps} />
                    </Grid.Column>
                  </Grid>
                </Grid.Column>
              )}
              <Grid.Column width={11}>
                <Grid centered>
                  <Grid.Column width={14}>
                    <Options formikProps={formikProps} />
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

export default BrowseQuestionsForm
