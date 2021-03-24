import React from 'react'

import { PageKey } from 'utils/index'

import {
  BrowseQuestionsForm,
  MyPageSection,
  QuestionsList,
  QuestionsListNav,
} from 'client/components/index'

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
      <QuestionsListNav {...props} />
      <QuestionsList
        paginationDisabled={paginationDisabled}
        onScrollUpBtnClick={onScrollUpBtnClick}
      />
    </>
  )
}

export default BrowseQuestionsPageView
