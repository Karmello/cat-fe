import React from 'react'
import { Divider, Button } from 'semantic-ui-react'

import {
  PageKey,
  SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS,
  QUESTION_LIST_ITEM_SHOW_DELAY,
} from 'utils/index'

import {
  BrowseQuestionsForm,
  MySection,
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
    isLoading,
    onSubmit,
    onScrollUpBtnClick,
    onRemoveUsername,
  } = props

  return (
    <>
      <MySection name={PageKey.BrowseQuestionsPage} onRemoveUsername={onRemoveUsername}>
        <BrowseQuestionsForm
          setActivePage={setActivePage}
          isLoading={isLoading}
          onSubmit={onSubmit}
        >
          {setValues => {
            children(setValues)
          }}
        </BrowseQuestionsForm>
      </MySection>
      <div id="questionListSection" style={{ minHeight: '700px' }}>
        <Divider hidden section />
        <QuestionsListNav {...props} />
        <QuestionsList
          questions={questions}
          activePage={activePage}
          isLoading={isLoading}
          animationDelay={QUESTION_LIST_ITEM_SHOW_DELAY}
        />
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
