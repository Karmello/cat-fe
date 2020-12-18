import React, { useState } from 'react'

import { watchQuestionRequest } from 'client/http/index'
import View from './View'

export default ({
  inputData,
  no,
  showQuickNavigation,
  deletable,
  onNavPrevClick,
  onNavNextClick,
  onDropdownDeleteClick,
  closeAppModal,
}) => {
  //
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  const onWatchClick = () => {
    setMakingRequest(true)
    watchQuestionRequest(inputData._id).then(() => {
      setMakingRequest(false)
    })
  }

  return (
    <View
      inputData={inputData}
      no={no}
      showQuickNavigation={showQuickNavigation}
      deletable={deletable}
      onNavPrevClick={onNavPrevClick}
      onNavNextClick={onNavNextClick}
      onDropdownDeleteClick={onDropdownDeleteClick}
      closeAppModal={closeAppModal}
      onWatchClick={onWatchClick}
      makingRequest={makingRequest}
    />
  )
}
