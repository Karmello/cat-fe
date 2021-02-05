import React from 'react'

import { PageKey } from 'utils/index'
import { BrowseQuestionsForm, MySection } from 'client/components/index'

import QuestionList from './QuestionList'
import QuestionListNav from './QuestionListNav/index'

export default props => {
  //
  const {
    children,
    dispatch,
    activePage,
    setActivePage,
    paginationDisabled,
    setPaginationDisabled,
    remoteData,
    currentQuestionId,
    onScrollUpBtnClick,
    onRemoveUsername,
    browseQuestionsForm,
  } = props

  return (
    <>
      <MySection
        name={PageKey.BrowseQuestionsPage}
        browseQuestionsForm={browseQuestionsForm}
        remoteData={remoteData}
        onRemoveUsername={onRemoveUsername}
        expandable
      >
        <BrowseQuestionsForm
          remoteData={remoteData}
          activePage={activePage}
          setActivePage={setActivePage}
          browseQuestionsForm={browseQuestionsForm}
        >
          {(isSubmitting, setValues) => {
            /* istanbul ignore next */
            if (isSubmitting !== paginationDisabled) setPaginationDisabled(isSubmitting)
            children(setValues)
          }}
        </BrowseQuestionsForm>
      </MySection>
      <QuestionListNav {...props} />
      <QuestionList
        dispatch={dispatch}
        remoteData={remoteData}
        currentQuestionId={currentQuestionId}
        paginationDisabled={paginationDisabled}
        onScrollUpBtnClick={onScrollUpBtnClick}
      />
    </>
  )
}
