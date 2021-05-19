import React from 'react'
import { Divider } from 'semantic-ui-react'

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
  } = props

  return (
    <>
      <MyPageSection name={PageKey.BrowseQuestionsPage} onRemoveUsername={onRemoveUsername}>
        <BrowseQuestionsForm activePage={activePage} setActivePage={setActivePage}>
          {(isSubmitting, setValues) => {
            if (isSubmitting !== paginationDisabled) setPaginationDisabled(isSubmitting)
            children(setValues)
          }}
        </BrowseQuestionsForm>
      </MyPageSection>
      <div id="questionListSection" style={{ minHeight: '700px' }}>
        <Divider hidden section />
        <QuestionsListNav {...props} />
        <QuestionsList
          paginationDisabled={paginationDisabled}
          onScrollUpBtnClick={onScrollUpBtnClick}
        />
      </div>
    </>
  )
}

export default BrowseQuestionsPageView
