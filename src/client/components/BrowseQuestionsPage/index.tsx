import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'

import { PageKey, TBrowseQuestionsFormValues, FormName, BROWSE_QUESTIONS_FORM_CONFIG } from 'utils/index'
import { storeFormState, resetQuestionsData } from 'client/store/actions/index'
import { submitBrowseQuestionsForm, scrollToQuestionListSection } from 'client/helpers/index'
import { readQuestionsRequest } from 'client/http/index'
import { MySection, QuestionsList } from 'client/components/index'

import Form from './form'
import { Provider, useContext } from './context'

const BrowseQuestionsPage = () => {
  //
  const dispatch = useDispatch()
  const { isLoading, setLoading, activePage, setActivePage } = useContext()

  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    if (isLoading) return
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...values,
        sortBy: BROWSE_QUESTIONS_FORM_CONFIG.find(c => c.filter === values.filter).sortOptions.includes(values.sortBy)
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

  const onPageNoChange = pageNo => {
    if (isLoading) return
    scrollToQuestionListSection()
    setActivePage(Number(pageNo))
    submitBrowseQuestionsForm()
  }

  useEffect(() => {
    return () => {
      dispatch(resetQuestionsData())
    }
  }, [])

  return (
    <>
      <MySection name={PageKey.BrowseQuestionsPage}>
        <Form onSubmit={onSubmit} />
      </MySection>
      <Divider hidden section />
      <QuestionsList activePage={activePage} isLoading={isLoading} onPageNoChange={onPageNoChange} />
    </>
  )
}

const WithContext = () => (
  <Provider>
    <BrowseQuestionsPage />
  </Provider>
)

export default WithContext
