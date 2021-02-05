import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'

import { READ_QUESTIONS_MAX, Filter } from 'shared/utils/index'
import { FormName, ModalName, TStore, TRemoteData, TBrowseQuestionsFormValues } from 'utils/index'
import { storeFormState } from 'client/store/actions/index'
import { scrollToQuestionList } from 'client/helpers/index'

import View from './View'

let setFormValues

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentQuestionId: string
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const BrowseQuestionsPage = (props: TProps) => {
  //
  const { dispatch, remoteData, browseQuestionsForm } = props
  const { questions } = remoteData

  const [activePage, setActivePage] = useState<number>(1)
  const [paginationDisabled, setPaginationDisabled] = useState<boolean>(false)

  const totalPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  /* istanbul ignore next */
  const onPageNoChange = pageNo => {
    setPaginationDisabled(true)
    setActivePage(Number(pageNo))
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  /* istanbul ignore next */
  const onScrollUpBtnClick = () => scrollToQuestionList()

  /* istanbul ignore next */
  const onRemoveUsername = () => {
    const formState = { ...browseQuestionsForm, filter: Filter.All, userFilter: null }
    setActivePage(1)
    setFormValues(formState)
    dispatch(storeFormState(FormName.BrowseQuestionsForm, formState))
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  return (
    <View
      totalPages={totalPages}
      activePage={activePage}
      setActivePage={setActivePage}
      paginationDisabled={paginationDisabled}
      setPaginationDisabled={setPaginationDisabled}
      onPageNoChange={onPageNoChange}
      onScrollUpBtnClick={onScrollUpBtnClick}
      onRemoveUsername={onRemoveUsername}
      {...props}
    >
      {setValues => (setFormValues = setValues)}
    </View>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    remoteData: store.remoteData,
    currentQuestionId: store.modal[ModalName.QuestionModal].questionId,
    browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
  })
)(BrowseQuestionsPage)
