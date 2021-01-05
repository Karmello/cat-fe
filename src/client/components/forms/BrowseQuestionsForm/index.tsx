import React from 'react'

import { Env } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, FormName } from 'utils/index'
import { getQuestionsReqParams } from 'client/helpers/index'
import { getQuestionsRequest } from 'client/http/index'
import { storeFormState } from 'client/store/actions/index'

import View from './View'

const BrowseQuestionsForm = ({
  dispatch,
  remoteData,
  activePage,
  setActivePage,
  browseQuestionsForm,
  children,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    //
    const params = getQuestionsReqParams(
      values,
      activePage,
      Boolean(browseQuestionsForm.userFilter),
      remoteData
    )

    return getQuestionsRequest(params)
      .then(res => {
        res.data.count > 0
          ? document.getElementById('questionListSection').scrollIntoView()
          : window.scrollTo(0, 0)
        dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
      })
      .catch(err => {
        dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
        if (process.env.NODE_ENV !== Env.Test) console.error(err)
      })
  }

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
