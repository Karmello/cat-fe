import { useLayoutEffect, useCallback } from 'react'

import { IQuestion } from 'cat-shared/utils'
import { useGetQuestionCategories } from 'client/api'

import {
  AppDivider,
  AppParagraph,
  AppSegment,
  AppButton,
  AppGroup,
  AppTable,
  AppLoader,
} from 'client/ui-building-blocks'

import { useGetProposedQuestions, useGetQuestionProposal } from './api'

import styles from './data-manager.module.scss'

const TABLE_COLUMNS = ['type', 'category', 'text', 'options', 'correctOptions', '']

export const DataManager = () => {
  const { data: questionCategories } = useGetQuestionCategories({})

  const {
    isLoading: isLoadingProposedQuestions,
    isFetching: isFetchingProposedQuestions,
    refetch: fetchProposedQuestions,
    data: proposedQuestions,
  } = useGetProposedQuestions()

  const { isFetching: isFetchingQuestionProposal, refetch: fetchQuestionProposal } =
    useGetQuestionProposal()

  useLayoutEffect(() => {
    document.title = 'CAT [Data Manager]'
  }, [])

  const onRefreshTheListBtnClick = () => {
    window.scrollTo(0, 0)
    setTimeout(fetchProposedQuestions)
  }

  const onGetNewQuestionBtnClick = () => {
    fetchQuestionProposal().then(fetchProposedQuestions)
  }

  const mapValue = useCallback(
    (rowData: object, colName: string, cellValue: unknown) => {
      if (colName === TABLE_COLUMNS[1]) {
        return <>{questionCategories.en.find(item => item.key === cellValue).text}</>
      } else if (colName === TABLE_COLUMNS[3]) {
        return (
          <ul style={{ paddingLeft: '15px' }}>
            {(cellValue as string[]).map((option, i) => (
              <li key={i}>{option}</li>
            ))}
          </ul>
        )
      } else if (colName === TABLE_COLUMNS[4]) {
        return (
          <ul style={{ paddingLeft: '15px' }}>
            {(cellValue as number[]).map((correctOptionIndex, i) => (
              <li key={i}>{(rowData as IQuestion).options[correctOptionIndex]}</li>
            ))}
          </ul>
        )
      } else if (colName === TABLE_COLUMNS[5]) {
        return <AppButton variant="success" text="Accept" />
      } else {
        return <>{cellValue}</>
      }
    },
    [questionCategories]
  )

  const Footer = (
    <AppButton
      variant="error"
      text="Reject all"
      disabled={
        isLoadingProposedQuestions ||
        isFetchingProposedQuestions ||
        isFetchingQuestionProposal
      }
    />
  )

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
          marginBottom="medium"
        />
        <AppSegment
          headerProps={{
            text: `Proposed questions (${proposedQuestions?.count || 0})`,
            marginBottom: 'xsmall',
          }}
        >
          <AppGroup gapSize="xsmall">
            <AppButton
              variant="info"
              text="Refresh the list"
              loading={isLoadingProposedQuestions || isFetchingProposedQuestions}
              disabled={isFetchingQuestionProposal}
              onClick={onRefreshTheListBtnClick}
            />
            <AppButton
              variant="info"
              text="Get new question"
              loading={isFetchingQuestionProposal}
              onClick={onGetNewQuestionBtnClick}
            />
          </AppGroup>
          <AppDivider size="small" />
          <AppLoader active={isLoadingProposedQuestions || isFetchingProposedQuestions}>
            <AppTable
              columns={TABLE_COLUMNS}
              rows={proposedQuestions?.data || []}
              mapValue={mapValue}
              Footer={Footer}
            />
          </AppLoader>
        </AppSegment>
      </AppSegment>
    </div>
  )
}
