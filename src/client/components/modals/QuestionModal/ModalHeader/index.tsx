import React from 'react'

import { PageKey } from 'utils/index'
import View from './View'

export default props => {
  //
  const { remoteData, inputData, currentPageKey } = props
  const { user, questions } = remoteData

  const showQuickNavigation = questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage
  const deletable = user && user._id === inputData.userId
  const watchable = user && user._id !== inputData.userId
  const reportable = user && user._id !== inputData.userId

  return (
    <View
      showQuickNavigation={showQuickNavigation}
      deletable={deletable}
      watchable={watchable}
      reportable={reportable}
      {...props}
    />
  )
}
