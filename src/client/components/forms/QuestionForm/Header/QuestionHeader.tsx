import React from 'react'

import { PageKey, TQuestionProps } from 'utils/index'

import View from './QuestionHeader.view'

const QuestionHeader = (props: TQuestionProps) => {
  //
  const {
    remoteData: { questions },
    currentPageKey,
  } = props

  const showQuickNavigation = questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage

  return <View showQuickNavigation={showQuickNavigation} {...props} />
}

export default QuestionHeader
