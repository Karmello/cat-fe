import React from 'react'

import { TBrowseQuestionsFormValues } from 'utils/index'
import { getQuestionsRequest } from 'client/http/index'

import View from './BrowseQuestionsForm.view'

const BrowseQuestionsForm = ({
  remoteData,
  activePage,
  setActivePage,
  browseQuestionsForm,
  children,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => getQuestionsRequest(values, activePage)

  return (
    <View
      onSubmit={onSubmit}
      remoteData={remoteData}
      setActivePage={setActivePage}
      browseQuestionsForm={browseQuestionsForm}
    >
      {(isSubmitting, setValues) => children(isSubmitting, setValues)}
    </View>
  )
}

export default BrowseQuestionsForm
