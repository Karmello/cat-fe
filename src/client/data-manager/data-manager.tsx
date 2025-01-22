import { useCallback, useEffect, useLayoutEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { ApiUrlPath, IQuestion } from 'cat-shared/utils'
import { useGetQuestionCategories } from 'client/api'
import { displaySomethingWentWrongError } from 'client/services'
import { usePage } from 'client/hooks'

import {
  AppDivider,
  AppParagraph,
  AppSegment,
  AppButton,
  AppTable,
  AppLoader,
} from 'client/ui-building-blocks'

import {
  TGetProposedQuestionsData,
  useDeleteProposedQuestions,
  useGetProposedQuestions,
  useGetQuestionProposal,
} from './api'

import { AcceptButton } from './components/AcceptButton'

import styles from './data-manager.module.scss'

const TABLE_COLUMNS = [
  'type',
  'category',
  'text',
  'options',
  'correctOptions',
  'explanation',
  '',
]

export const DataManager = () => {
  const queryClient = useQueryClient()

  const { navigateTo } = usePage()

  const { data: questionCategories } = useGetQuestionCategories({})

  const {
    isLoading: isLoadingProposedQuestions,
    isFetching: isFetchingProposedQuestions,
    refetch: fetchProposedQuestions,
    data: proposedQuestions,
  } = useGetProposedQuestions()

  const { isFetching: isFetchingQuestionProposal, refetch: fetchQuestionProposal } =
    useGetQuestionProposal()

  const { mutateAsync: deleteProposedQuestions, isLoading: isDeletingProposedQuestions } =
    useDeleteProposedQuestions()

  useLayoutEffect(() => {
    document.title = 'CAT [Data Manager]'
  }, [])

  useEffect(() => {
    fetchProposedQuestions()
  }, [fetchProposedQuestions])

  const onBackToAppBtnClick = () => {
    navigateTo({ path: '/' })
  }

  const onGenerateQuestionBtnClick = async () => {
    const res = await fetchQuestionProposal()

    if (!res.isError) {
      queryClient.setQueryData(
        [ApiUrlPath.GetProposedQuestions],
        ({ count, data }: TGetProposedQuestionsData) => {
          return {
            count: count + 1,
            data: [...data, res.data],
          }
        }
      )
    } else {
      displaySomethingWentWrongError()
    }
  }

  const onRejectAllBtnClick = async () => {
    await deleteProposedQuestions({
      questionIds: proposedQuestions.data.map(q => q._id.toString()),
    })

    queryClient.setQueryData([ApiUrlPath.GetProposedQuestions], () => {
      return {
        count: 0,
        data: [],
      }
    })
  }

  const mapValue = useCallback(
    (rowData: IQuestion, colName: string) => {
      const cellValue = rowData[colName]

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
              <li key={i}>{rowData.options[correctOptionIndex]}</li>
            ))}
          </ul>
        )
      } else if (colName === TABLE_COLUMNS[6]) {
        return <AcceptButton question={rowData} disabled={isFetchingQuestionProposal} />
      } else {
        return <>{cellValue}</>
      }
    },
    [questionCategories, isFetchingQuestionProposal]
  )

  const Footer = (
    <AppButton
      variant="error"
      text="Reject all"
      loading={isDeletingProposedQuestions}
      disabled={isFetchingQuestionProposal}
      onClick={onRejectAllBtnClick}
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
          marginBottom="xsmall"
        />
        <AppButton
          text="Back to app"
          iconName="ANGLE_DOUBLE_LEFT"
          onClick={onBackToAppBtnClick}
        />
        <AppDivider />
        <AppSegment
          headerProps={{
            text: `Proposed questions (${proposedQuestions?.count || 0})`,
            marginBottom: 'xsmall',
          }}
        >
          <AppButton
            variant="info"
            text="Generate question"
            loading={isFetchingQuestionProposal}
            disabled={isLoadingProposedQuestions || isFetchingProposedQuestions}
            onClick={onGenerateQuestionBtnClick}
          />
          <AppDivider size="small" />
          <AppLoader active={isLoadingProposedQuestions || isFetchingProposedQuestions}>
            <AppTable
              columns={TABLE_COLUMNS}
              rows={proposedQuestions?.data || []}
              mapValue={mapValue}
              Footer={proposedQuestions?.data.length > 0 ? Footer : null}
              showRowNo
            />
          </AppLoader>
        </AppSegment>
      </AppSegment>
    </div>
  )
}
