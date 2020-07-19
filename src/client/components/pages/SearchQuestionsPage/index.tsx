import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Box } from '@material-ui/core'

import { SEARCH_QUESTIONS_MAX } from 'shared/utils/index'
import { SearchQuestionsForm, QuestionList, Pagination } from 'client/components/index'
import { setAppModalQuestionId, toggleLoading, resetQuestionsData } from 'client/store/actions'
import { TStore, TRemoteData } from 'utils/index'

type TProps = {
  remoteData: TRemoteData
}

const SearchQuestionsPage = ({ remoteData }: TProps) => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(resetQuestionsData())
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))
  const onRequestDone = () => dispatch(toggleLoading(false))

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <Box mb={2}>
        <SearchQuestionsForm onRequestDone={onRequestDone} />
      </Box>
      <Pagination numOfPages={Math.ceil(remoteData.questions.count / SEARCH_QUESTIONS_MAX)}>
        {() => <QuestionList remoteData={remoteData} onItemClick={onItemClick} />}
      </Pagination>
    </div>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(SearchQuestionsPage)
