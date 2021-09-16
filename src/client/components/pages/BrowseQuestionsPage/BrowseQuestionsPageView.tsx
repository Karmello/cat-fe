import React from 'react'
import { Divider } from 'semantic-ui-react'

import { PageKey } from 'utils/index'
import { BrowseQuestionsForm, MySection, QuestionsList } from 'client/components/index'

const BrowseQuestionsPageView = props => {
  //
  const {
    children,
    questions,
    activePage,
    setActivePage,
    isLoading,
    onSubmit,
    onPageNoChange,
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
      <Divider hidden section />
      <QuestionsList
        questions={questions}
        activePage={activePage}
        isLoading={isLoading}
        onPageNoChange={onPageNoChange}
      />
    </>
  )
}

export default BrowseQuestionsPageView
