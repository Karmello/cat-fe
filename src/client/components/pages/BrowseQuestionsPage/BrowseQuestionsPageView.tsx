import React from 'react'

import { PageKey } from 'utils/index'
import { BrowseQuestionsForm, MyPageSection } from 'client/components/index'

import QuestionList from './QuestionList/QuestionList'
import QuestionListNav from './QuestionListNav/QuestionListNav'

const BrowseQuestionsPageView = props => {
  //
  const {
    children,
    activePage,
    setActivePage,
    paginationDisabled,
    setPaginationDisabled,
    onScrollUpBtnClick,
    onRemoveUsername,
    browseQuestionsForm,
  } = props

  return (
    <>
      <MyPageSection
        name={PageKey.BrowseQuestionsPage}
        onRemoveUsername={onRemoveUsername}
        expandable
      >
        <BrowseQuestionsForm
          activePage={activePage}
          setActivePage={setActivePage}
          browseQuestionsForm={browseQuestionsForm}
        >
          {(isSubmitting, setValues) => {
            if (isSubmitting !== paginationDisabled) setPaginationDisabled(isSubmitting)
            children(setValues)
          }}
        </BrowseQuestionsForm>
      </MyPageSection>
      <QuestionListNav {...props} />
      <QuestionList
        paginationDisabled={paginationDisabled}
        onScrollUpBtnClick={onScrollUpBtnClick}
      />
    </>
  )
}

export default BrowseQuestionsPageView
