import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { SEARCH_QUESTIONS_MAX } from 'shared/utils/index'
import { SearchQuestionsForm, QuestionList, PageTabs } from 'client/components/index'
import { setAppModalQuestionId, toggleLoading } from 'client/store/actions'
import { TStore, TRemoteData } from 'utils/index'

type TProps = {
  remoteData: TRemoteData
  isLoading: boolean
  appModalQuestionId: string
}

const SearchQuestionsPage = ({ remoteData, isLoading, appModalQuestionId }: TProps) => {
  //
  const dispatch = useDispatch()

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))
  const onRequestDone = () => dispatch(toggleLoading(false))

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <SearchQuestionsForm onRequestDone={onRequestDone} />
      <PageTabs
        tabs={['tab1']}
        numOfPages={Math.ceil(remoteData.questions.count / SEARCH_QUESTIONS_MAX)}
        showContent={Boolean(!isLoading || appModalQuestionId)}
      >
        <QuestionList remoteData={remoteData} onItemClick={onItemClick} />
      </PageTabs>
    </div>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  isLoading: store.app.isLoading,
  appModalQuestionId: store.app.appModalQuestionId,
}))(SearchQuestionsPage)
