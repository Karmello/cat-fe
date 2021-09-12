import React from 'react'
import { Divider, Button } from 'semantic-ui-react'

import { PageKey, SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'utils/index'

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
    questions,
    activePage,
    setActivePage,
    paginationDisabled,
    onScrollUpBtnClick,
    onRemoveUsername,
  } = props

  return (
    <>
      <MyPageSection name={PageKey.BrowseQuestionsPage} onRemoveUsername={onRemoveUsername}>
        <BrowseQuestionsForm activePage={activePage} setActivePage={setActivePage}>
          {setValues => {
            children(setValues)
          }}
        </BrowseQuestionsForm>
      </MyPageSection>
      <div
        id="questionListSection"
        style={{ minHeight: '700px', maxWidth: '1100px', margin: '0 auto' }}
      >
        <Divider hidden section />
        <QuestionsListNav {...props} />
        <QuestionsList activePage={activePage} paginationDisabled={paginationDisabled} />
        {questions.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
          <>
            <Divider hidden section />
            <QuestionsListNav {...props} hideTotal />
            <Divider hidden />
            <Button floated="right" icon="angle double up" onClick={onScrollUpBtnClick} />
          </>
        )}
      </div>
    </>
  )
}

export default BrowseQuestionsPageView
