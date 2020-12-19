import React from 'react'

import { Env } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, BROWSE_PAGE_CONFIG } from 'utils/index'
import { setLocalItem, getQuestionsReqParams } from 'client/helpers/index'
import { getQuestionsRequest } from 'client/http/index'

import View from './View'

const BrowseQuestionsForm = ({
  remoteData,
  activePage,
  setActivePage,
  initialValues,
  filterByOtherUser,
  children,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    //
    setLocalItem(BROWSE_PAGE_CONFIG, JSON.stringify({ ...values, activePage }))
    const params = getQuestionsReqParams(values, activePage, filterByOtherUser, remoteData)

    return getQuestionsRequest(params)
      .then(res =>
        res.data.count > 0
          ? document.getElementById('questionListSection').scrollIntoView()
          : window.scrollTo(0, 0)
      )
      .catch(err => {
        if (process.env.NODE_ENV !== Env.Test) console.error(err)
      })
  }

  return (
    <View
      onSubmit={onSubmit}
      remoteData={remoteData}
      setActivePage={setActivePage}
      initialValues={initialValues}
      filterByOtherUser={filterByOtherUser}
    >
      {isSubmitting => children(isSubmitting)}
    </View>
  )
}

export default BrowseQuestionsForm
