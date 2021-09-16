import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import { READ_QUESTIONS_MAX, SortBy } from 'shared/utils/index'
import {
  FormName,
  TStore,
  TBrowseQuestionsFormValues,
  BROWSE_QUESTIONS_FORM_CONFIG,
} from 'utils/index'
import { storeFormState, resetQuestionsData } from 'client/store/actions/index'
import { scrollToQuestionListSection, submitBrowseQuestionsForm } from 'client/helpers/index'
import { readQuestionsRequest } from 'client/http/index'

import BrowseQuestionsPageView from './BrowseQuestionsPageView'

let setFormValues

type TProps = {
  questions: { count: number }
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const BrowseQuestionsPage = ({ questions, browseQuestionsForm }: TProps) => {
  //
  const [activePage, setActivePage] = useState<number>(1)
  const [isLoading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()

  const totalPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...values,
        sortBy: BROWSE_QUESTIONS_FORM_CONFIG.find(
          c => c.filter === values.filter
        ).sortOptions.includes(values.sortBy)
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
    setActivePage(Number(pageNo))
    submitBrowseQuestionsForm()
  }

  const onScrollUpBtnClick = () => scrollToQuestionListSection()

  const onRemoveUsername = () => {
    const formState = {
      ...browseQuestionsForm,
      userFilter: null,
      sortBy: SortBy.DateCreated,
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
      isLoading={isLoading}
      onSubmit={onSubmit}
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
