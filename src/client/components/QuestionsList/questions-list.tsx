import { useTranslation } from 'react-i18next'

import { IQuestion } from 'atw-shared/utils'
import { QuestionModal } from 'client/components'
import { List } from 'client/ui-building-blocks'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import QuestionListItem from './question-list-item'

type Props = {
  questionsData: TQuestionsData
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
  const { t } = useTranslation()

  const { listActiveQuestionId, setListActiveQuestionId, setBrowseQuestionsPageState } =
    useAppContext()

  const { showQuestionModal, toggleQuestionModal } = useModalDialogContext()

  const onPageChange = (pageNo: number) => {
    if (!isLoading && !isFetching) {
      setBrowseQuestionsPageState(state => ({ ...state, pageNo }))
    }
  }

  const renderItem = (item: IQuestion, i: number) => {
    const onItemClick = () => {
      if (!isLoading && !isFetching) {
        setListActiveQuestionId(item._id.toString())
        toggleQuestionModal(true)
      }
    }

    return (
      <QuestionListItem
        key={i}
        activePage={activePage}
        item={item}
        isFetching={isLoading || isFetching}
        onItemClick={onItemClick}
      />
    )
  }

  return (
    <>
      <List
        data={questionsData}
        renderItem={renderItem}
        title={title}
        isLoading={isLoading}
        isFetching={isFetching}
        noItemsMsg={t('common.info.nothingToDisplay')}
        pageSize={pageSize}
        activePage={activePage}
        onPageChange={onPageChange}
      />
      {showQuestionModal && (
        <>
          <QuestionModal
            questionId={listActiveQuestionId}
            questionsData={questionsData}
          />
        </>
      )}
    </>
  )
}

export default QuestionsList
