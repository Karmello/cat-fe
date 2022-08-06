import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Divider, Form, Grid, Button } from 'semantic-ui-react'
import { Formik, FormikProps } from 'formik'

import { AccountStatus } from 'atw-shared/utils'
import { storeFormState, resetQuestionsData } from 'client/store/actions'
import { submitBrowseQuestionsForm, scrollToQuestionListSection } from 'client/helpers'
import { readQuestionsRequest } from 'client/http'
import { SectionContainer, QuestionsList } from 'client/components'
import { useStoreData } from 'client/hooks'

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
import { getFormConfig } from './helpers'

const onScrollUpBtnClick = () => scrollToQuestionListSection()

const BrowseQuestionsPage = () => {
  const {
    app: { currentAccountStatus },
    form,
    api: { questions },
  } = useStoreData()

  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { isLoading, setLoading, activePage, setActivePage } = useContext()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  useEffect(() => {
    submitBrowseQuestionsForm()
  }, [])

  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = currentAccountStatus === AccountStatus.PAID && !filterByOtherUser

  const formConfig = getFormConfig(t)

  const onSubmit = (values: BrowseQuestionsFormValues) => {
    if (isLoading) return
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...values,
        sortBy: formConfig
          .find(c => c.filter === values.filter)
          .sortOptions.includes(values.sortBy)
          ? values.sortBy
          : null,
      })
    )
    setLoading(true)
    readQuestionsRequest(activePage).then(
      () => setLoading(false),
      () => setLoading(false)
    )
  }

  const onPageNoChange = (pageNo: number) => {
    if (isLoading) return
    scrollToQuestionListSection()
    setActivePage(pageNo)
    submitBrowseQuestionsForm()
  }

  useEffect(() => {
    return () => {
      dispatch(resetQuestionsData())
    }
  }, [])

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
      </SectionContainer>
      <Divider hidden section />
      <div id="questionListSection" style={{ minHeight: '700px' }}>
        <Nav onPageNoChange={onPageNoChange} />
        <Divider hidden />
        <QuestionsList activePage={activePage} isLoading={isLoading} />
      </div>
      {questions.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
        <>
          <Divider hidden section />
          <Nav onPageNoChange={onPageNoChange} hideTotal />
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
