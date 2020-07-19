import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { SEARCH_QUESTIONS_MAX } from 'shared/utils/index'
import { SearchQuestionsForm, QuestionList, Pagination } from 'client/components/index'
import { setAppModalQuestionId, toggleLoading } from 'client/store/actions'
import { TStore, TRemoteData } from 'utils/index'

type TProps = {
  remoteData: TRemoteData
}

const SearchQuestionsPage = ({ remoteData }: TProps) => {
  //
  const dispatch = useDispatch()

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))
  const onRequestDone = () => dispatch(toggleLoading(false))

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <SearchQuestionsForm onRequestDone={onRequestDone} />
      <Pagination numOfPages={Math.ceil(remoteData.questions.count / SEARCH_QUESTIONS_MAX)}>
        <QuestionList remoteData={remoteData} onItemClick={onItemClick} />
      </Pagination>
    </div>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(SearchQuestionsPage)
