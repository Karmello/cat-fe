import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { DataGrid } from '@karmello/ui-bb'

import { IQuestion } from 'cat-shared/utils'
import { QuestionModal } from 'client/components'
import { useModalDialogContext, usePage, usePageStateContext } from 'client/hooks'
import { type TGetQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import QuestionListItem from './question-list-item'

type Props = {
  questionsData: TGetQuestionsData
  isLoading: boolean
  isFetching: boolean
  title?: string
  pageSize: number
  activePage?: number
}

const QuestionsList = ({
  questionsData = { count: 0, data: [] },
  isLoading,
  isFetching,
  pageSize,
  title,
  activePage,
}: Props) => {
  const { t } = useTranslation('cat')
  const { pathname } = useLocation()

  const { navigateTo } = usePage()

  const { listActiveQuestionId, setBrowseQuestionsPageState } = usePageStateContext()

  const { showQuestionModal, toggleQuestionModal, closeAllModals } =
    useModalDialogContext()

  useEffect(() => {
    if (listActiveQuestionId) {
      toggleQuestionModal(true)
    } else {
      closeAllModals()
    }
  }, [listActiveQuestionId])

  const onPageChange = (pageNo: number) => {
    if (!isLoading && !isFetching) {
      setBrowseQuestionsPageState(state => ({ ...state, pageNo }))
    }
  }

  return (
    <>
      <DataGrid<TGetQuestionsData['data'][number]>
        type="grid"
        data={questionsData.data}
        Item={item => {
          const onItemClick = () => {
            if (!isLoading && !isFetching) {
              navigateTo({
                path: pathname,
                query: { questionId: item._id.toString() },
                preventScroll: true,
              })
            }
          }

          return (
            <QuestionListItem
              key={item._id.toString()}
              activePage={activePage}
              item={item}
              isFetching={isLoading || isFetching}
              onItemClick={onItemClick}
            />
          )
        }}
      />
      <QuestionModal
        questionsData={questionsData}
        question={questionsData.data.find(q => q._id.toString() === listActiveQuestionId)}
        open={showQuestionModal}
      />
    </>
  )
}

export default QuestionsList
