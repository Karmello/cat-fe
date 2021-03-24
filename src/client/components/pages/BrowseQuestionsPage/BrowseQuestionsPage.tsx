import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import { READ_QUESTIONS_MAX, Filter } from 'shared/utils/index'
import { FormName, TStore, TBrowseQuestionsFormValues } from 'utils/index'
import { storeFormState } from 'client/store/actions/index'
import { scrollToQuestionsList } from 'client/helpers/index'

import BrowseQuestionsPageView from './BrowseQuestionsPageView'

let setFormValues

type TProps = {
  questions: { count: number }
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const BrowseQuestionsPage = (props: TProps) => {
  //
  const dispatch = useDispatch()
  const { questions, browseQuestionsForm } = props

  const [activePage, setActivePage] = useState<number>(1)
  const [paginationDisabled, setPaginationDisabled] = useState<boolean>(false)

  const totalPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  const onPageNoChange = pageNo => {
    setPaginationDisabled(true)
    setActivePage(Number(pageNo))
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  const onScrollUpBtnClick = () => scrollToQuestionsList()

  const onRemoveUsername = () => {
    const formState = { ...browseQuestionsForm, filter: Filter.All, userFilter: null }
    setActivePage(1)
    setFormValues(formState)
    dispatch(storeFormState(FormName.BrowseQuestionsForm, formState))
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  return (
    <BrowseQuestionsPageView
      totalPages={totalPages}
      activePage={activePage}
      setActivePage={setActivePage}
      paginationDisabled={paginationDisabled}
      setPaginationDisabled={setPaginationDisabled}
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
  questions: store.remoteData.questions,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(BrowseQuestionsPage)
