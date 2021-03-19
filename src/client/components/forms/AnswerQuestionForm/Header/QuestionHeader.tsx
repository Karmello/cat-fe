import React from 'react'
import { IQuestion } from 'shared/utils'

import { PageKey, TModal, TRemoteData } from 'utils/index'
import View from './QuestionHeader.view'

type TProps = {
  no?: number
  didVote: boolean
  showStats: boolean
  makingRequest: boolean
  setMakingRequest: (isMaking: boolean) => void
  remoteData?: TRemoteData
  inputData: IQuestion
  modal?: TModal
  currentPageKey?: PageKey
  onNavPrevClick: () => void
  onNavNextClick: () => void
  onToggleStatsClick: () => void
}

const QuestionHeader = (props: TProps) => {
  //
  const {
    remoteData: { questions },
    currentPageKey,
  } = props

  const showQuickNavigation = questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage

  return <View showQuickNavigation={showQuickNavigation} {...props} />
}

export default QuestionHeader
