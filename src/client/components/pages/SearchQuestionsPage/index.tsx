import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { SearchQuestionsForm, QuestionList } from 'client/components/index'
import { setAppModalQuestionId } from 'client/store/actions'
import { TStore, TRemoteData } from 'utils/index'

type TProps = {
  remoteData: TRemoteData
}

const SearchQuestionsPage = ({ remoteData }: TProps) => {
  //
  const dispatch = useDispatch()

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))

  return (
    <>
      <SearchQuestionsForm />
      <QuestionList remoteData={remoteData} onItemClick={onItemClick} />
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(SearchQuestionsPage)
