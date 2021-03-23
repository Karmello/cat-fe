import React from 'react'

import { TBrowseQuestionsFormValues } from 'utils/index'
import { getQuestionsRequest } from 'client/http/index'

import BrowseQuestionsFormView from './BrowseQuestionsFormView'

const BrowseQuestionsForm = ({ activePage, setActivePage, browseQuestionsForm, children }) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => getQuestionsRequest(values, activePage)

  return (
    <BrowseQuestionsFormView
      onSubmit={onSubmit}
      setActivePage={setActivePage}
      browseQuestionsForm={browseQuestionsForm}
    >
      {(isSubmitting, setValues) => children(isSubmitting, setValues)}
    </BrowseQuestionsFormView>
  )
}

export default BrowseQuestionsForm
