import { useDispatch } from 'react-redux'
import { Divider, Form, Grid, Button } from 'semantic-ui-react'
import { Formik, FormikProps } from 'formik'

import { AccountStatus } from 'atw-shared/utils'
import { storeFormState } from 'client/store/actions'
import { submitBrowseQuestionsForm } from 'client/helpers'
import { SectionContainer, QuestionsList } from 'client/components'
import { useStoreData, useGetQuestions } from 'client/hooks'

import {
  PageKey,
  BrowseQuestionsFormValues,
  FormName,
  SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS,
} from 'client/utils'

import Menu from './menu'
import Options from './options'
import Nav from './nav'
import { Provider, useContext } from './context'
import { FORM_CONFIG } from './constants'
import { scrollToQuestionListSection } from './helpers'

const onScrollUpBtnClick = () => scrollToQuestionListSection()

const BrowseQuestionsPage = () => {
  const {
    app: { currentAccountStatus },
    form,
  } = useStoreData()

  const dispatch = useDispatch()
  const { activePage, setActivePage } = useContext()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = currentAccountStatus === AccountStatus.PAID && !filterByOtherUser

  const questions = useGetQuestions(browseQuestionsForm, activePage)

  const onSubmit = (values: BrowseQuestionsFormValues) => {
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...values,
        sortBy: FORM_CONFIG.find(c => c.filter === values.filter).sortOptions.includes(
          values.sortBy
        )
          ? values.sortBy
          : null,
      })
    )
  }

  const onPageNoChange = (pageNo: number) => {
    scrollToQuestionListSection()
    setActivePage(pageNo)
    submitBrowseQuestionsForm()
  }

  return (
    <>
      <SectionContainer name={PageKey.BrowseQuestionsPage}>
        <Formik
          initialValues={browseQuestionsForm}
          onSubmit={onSubmit}
          validateOnChange={false}
          validateOnBlur={false}
        >
          {(formikProps: FormikProps<BrowseQuestionsFormValues>) => {
            const { handleSubmit } = formikProps

            return (
              <Form onSubmit={handleSubmit}>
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
      </SectionContainer>
      <Divider hidden section />
      <div id="questionListSection" style={{ minHeight: '700px' }}>
        <Nav data={questions.data} onPageNoChange={onPageNoChange} />
        <Divider hidden />
        <QuestionsList
          activePage={activePage}
          isLoading={questions.isFetching}
          data={questions.data?.data}
        />
      </div>
      {questions.data?.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
        <>
          <Divider hidden section />
          <Nav data={questions.data} onPageNoChange={onPageNoChange} hideTotal />
          <Divider hidden />
          <Button floated="right" icon="angle double up" onClick={onScrollUpBtnClick} />
        </>
      )}
    </>
  )
}

const WithContext = () => (
  <Provider>
    <BrowseQuestionsPage />
  </Provider>
)

export default WithContext
