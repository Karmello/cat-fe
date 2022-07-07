import React from 'react'
import { Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { PageKey, TBrowseQuestionsFormValues } from 'utils/index'
import { BrowseQuestionsForm, MySection, QuestionsList } from 'client/components/index'

type TProps = {
  children: (setValues: () => void) => void
  questions: { count: number; data: IQuestion[] }
  activePage: number
  setActivePage: (pageNo: number) => void
  isLoading: boolean
  onSubmit: (values: TBrowseQuestionsFormValues) => void
  onPageNoChange: (pageNo: number) => void
  onRemoveUsername: () => void
}

const BrowseQuestionsPageView = (props: TProps) => {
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
