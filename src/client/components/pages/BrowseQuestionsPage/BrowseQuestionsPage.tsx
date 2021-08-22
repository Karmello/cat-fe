import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import { Filter, READ_QUESTIONS_MAX } from 'shared/utils/index'
import { FormName, TStore, TBrowseQuestionsFormValues } from 'utils/index'
import { storeFormState, resetQuestionsData } from 'client/store/actions/index'
import { scrollToQuestionListSection, submitBrowseQuestionsForm } from 'client/helpers/index'

import BrowseQuestionsPageView from './BrowseQuestionsPageView'

let setFormValues

type TProps = {
  isMakingRequest: boolean
  questions: { count: number }
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const BrowseQuestionsPage = (props: TProps) => {
  //
  const dispatch = useDispatch()
  const { isMakingRequest, questions, browseQuestionsForm } = props

  const [activePage, setActivePage] = useState<number>(1)

  const totalPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  const onPageNoChange = pageNo => {
    setActivePage(Number(pageNo))
    submitBrowseQuestionsForm()
  }

  const onScrollUpBtnClick = () => scrollToQuestionListSection()

  const onRemoveUsername = () => {
    const formState = {
      ...browseQuestionsForm,
      filter: Filter.NotAnswered,
      userFilter: null,
    }
    setActivePage(1)
    setFormValues(formState)
    dispatch(storeFormState(FormName.BrowseQuestionsForm, formState))
    submitBrowseQuestionsForm()
  }

  useEffect(() => {
    return () => {
      dispatch(resetQuestionsData())
    }
  }, [])

  return (
    <BrowseQuestionsPageView
      totalPages={totalPages}
      activePage={activePage}
      setActivePage={setActivePage}
      paginationDisabled={isMakingRequest}
      onPageNoChange={onPageNoChange}
      onScrollUpBtnClick={onScrollUpBtnClick}
      onRemoveUsername={onRemoveUsername}
      questions={questions}
      browseQuestionsForm={browseQuestionsForm}
    >
      {setValues => (setFormValues = setValues)}
    </BrowseQuestionsPageView>
  )
}

export default connect((store: TStore) => ({
  isMakingRequest: store.app.isMakingRequest,
  questions: store.remoteData.questions,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(BrowseQuestionsPage)
