import { useDispatch } from 'react-redux'
import { Divider, Form, Grid } from 'semantic-ui-react'
import { Formik, FormikProps } from 'formik'

import { setFormState } from 'client/store/actions'
import { SectionContainer, QuestionsList } from 'client/components'
import { useStoreData, useBrowseQuestionsContext, useSnackBar } from 'client/hooks'
import { isAccountFull } from 'client/hooks/useStoreData'
import { useGetQuestions } from 'client/api'
import { PageKey, BrowseQuestionsFormValues, FormName } from 'client/utils'

import Menu from './menu'
import Options from './options'
import Nav from './nav'

const BrowseQuestionsPage = () => {
  const { form } = useStoreData()
  const dispatch = useDispatch()
  const { activePage, setActivePage } = useBrowseQuestionsContext()
  const { displaySnackBar } = useSnackBar()

  const questions = useGetQuestions({
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]
  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = isAccountFull() && !filterByOtherUser

  const onPageNoChange = (pageNo: number) => {
    if (!questions.isLoading && !questions.isFetching) {
      setActivePage(pageNo)
    }
  }

  return (
    <>
      <SectionContainer name={PageKey.BrowseQuestionsPage}>
        <Formik
          initialValues={browseQuestionsForm}
          onSubmit={null}
          validateOnChange={false}
          validateOnBlur={false}
          enableReinitialize={true}
        >
          {(formikProps: FormikProps<BrowseQuestionsFormValues>) => {
            const { handleSubmit, values, dirty } = formikProps

            const onSubmit = e => {
              if (dirty) {
                dispatch(setFormState(FormName.BrowseQuestionsForm, values))
              } else {
                if (!questions.data?.data?.length) {
                  setActivePage(1)
                }
                questions.refetch()
              }
              handleSubmit(e)
            }

            return (
              <Form onSubmit={onSubmit}>
                <Grid columns={showMenu ? 1 : 2} centered stackable divided>
                  {showMenu && (
                    <Grid.Column width={5}>
                      <Grid centered>
                        <Grid.Column width={14}>
                          <Menu
                            formikProps={formikProps}
                            isLoading={questions.isFetching}
                          />
                        </Grid.Column>
                      </Grid>
                    </Grid.Column>
                  )}
                  <Grid.Column width={11}>
                    <Grid centered>
                      <Grid.Column width={14}>
                        <Options
                          formikProps={formikProps}
                          isLoading={questions.isFetching}
                        />
                      </Grid.Column>
                    </Grid>
                  </Grid.Column>
                </Grid>
              </Form>
            )
          }}
        </Formik>
        <Divider section />
        <Nav data={questions.data} onPageNoChange={onPageNoChange} />
      </SectionContainer>
      <div style={{ minHeight: '700px' }}>
        <Divider hidden section />
        <QuestionsList
          activePage={activePage}
          isLoading={questions.isFetching}
          data={questions.data?.data}
        />
      </div>
    </>
  )
}

export default BrowseQuestionsPage
