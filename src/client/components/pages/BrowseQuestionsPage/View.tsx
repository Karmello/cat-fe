import React from 'react'
import { Divider } from 'semantic-ui-react'

import { PageKey } from 'utils/index'
import { BrowseQuestionsForm, PageSection } from 'client/components/index'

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
      <PageSection
        name={PageKey.BrowseQuestionsPage}
        browseQuestionsForm={browseQuestionsForm}
        remoteData={remoteData}
        onRemoveUsername={onRemoveUsername}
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
      </PageSection>
      <Divider hidden section />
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
