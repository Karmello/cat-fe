import React from 'react'
import { Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { PageKey, TBrowseQuestionsFormValues } from 'utils/index'
import { MySection, QuestionsList } from 'client/components/index'

import BrowseQuestionsForm from './BrowseQuestionsForm'

type TProps = {
  children: (setValues: (values: unknown, shouldValidate?: boolean) => void) => void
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
  const { children, questions, activePage, setActivePage, isLoading, onSubmit, onPageNoChange, onRemoveUsername } =
    props

  return (
    <>
      <MySection name={PageKey.BrowseQuestionsPage} onRemoveUsername={onRemoveUsername}>
        <BrowseQuestionsForm setActivePage={setActivePage} isLoading={isLoading} onSubmit={onSubmit}>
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
