import React from 'react'
import { Dispatch } from 'redux'

import { IQuestion } from 'shared/utils/index'
import { PageKey, TRemoteData, TModal } from 'utils/index'

import View from './View'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  modal: TModal
  currentPageKey: PageKey
  inputData: IQuestion
  no?: number
  makingRequest: boolean
  setMakingRequest: (makingRequest: boolean) => void
  onNavPrevClick?: () => void
  onNavNextClick?: () => void
  closeModal?: () => void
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
