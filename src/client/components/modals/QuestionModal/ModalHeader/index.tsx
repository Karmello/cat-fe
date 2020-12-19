import React from 'react'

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
  makingRequest,
  onWatchClick,
}) => {
  //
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
