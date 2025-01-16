import { useLayoutEffect } from 'react'

import { IQuestion } from 'cat-shared/utils'

import {
  AppDivider,
  AppParagraph,
  AppSegment,
  AppList,
  AppButton,
  AppGroup,
} from 'client/ui-building-blocks'

import { useGetProposedQuestions, useGetQuestionProposal } from './api'

import styles from './data-manager.module.scss'

export const DataManager = () => {
  const {
    isLoading: isLoadingProposedQuestions,
    isFetching: isFetchingProposedQuestions,
    refetch: fetchProposedQuestions,
  } = useGetProposedQuestions()

  const { isFetching: isFetchingQuestionProposal, refetch: fetchQuestionProposal } =
    useGetQuestionProposal()

  useLayoutEffect(() => {
    document.title = 'CAT [Data Manager]'
  }, [])

  const renderItem = (question: IQuestion) => {
    return <>item</>
  }

  return (
    <div className={styles.dataManager}>
      <AppDivider />
      <AppSegment
        headerProps={{
          text: 'Data Manager',
          iconProps: {
            name: 'DATABASE',
          },
          size: 'large',
          marginBottom: 'small',
        }}
        maxWidth="large"
        centered
      >
        <AppParagraph
          text="A place for managing all application data, especially for handling questions creation process."
          marginBottom="small"
        />
        <AppList
          title="Proposed questions"
          renderItem={renderItem}
          isLoading={isLoadingProposedQuestions}
          isFetching={isFetchingProposedQuestions}
        />
        <AppGroup gapSize="xsmall">
          <AppButton
            variant="info"
            text="Refetch"
            loading={isLoadingProposedQuestions || isFetchingProposedQuestions}
            onClick={fetchProposedQuestions}
          />
          <AppButton
            variant="info"
            text="Get new question"
            loading={isFetchingQuestionProposal}
            onClick={fetchQuestionProposal}
          />
        </AppGroup>
      </AppSegment>
    </div>
  )
}
