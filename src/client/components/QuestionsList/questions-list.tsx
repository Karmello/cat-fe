import { useTranslation } from 'react-i18next'

import { IQuestion } from 'atw-shared/utils'
import { SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'client/utils'
import { QuestionModal } from 'client/components'
import { List } from 'client/ui-building-blocks'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import QuestionListItem from './question-list-item'

type Props = {
  questionsData: TQuestionsData
  isLoading: boolean
  isFetching: boolean
  readItemsMaxCount: number
  title?: string
  activePage?: number
}

const QuestionsList = ({
  questionsData = { count: 0, data: [] },
  isLoading,
  isFetching,
  readItemsMaxCount,
  title,
  activePage,
}: Props) => {
  const { t } = useTranslation()

  const { listActiveQuestionId, setListActiveQuestionId, setBrowseQuestionsPageState } =
    useAppContext()

  const { showQuestionModal, toggleQuestionModal } = useModalDialogContext()

  const onPageNoChange = (pageNo: number) => {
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
        displayScrollTopBtn={
          questionsData.data?.length >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS
        }
        isLoading={isLoading}
        isFetching={isFetching}
        noItemsMsg={t('common.info.nothingToDisplay')}
        activePage={activePage}
        onPageNoChange={onPageNoChange}
        readItemsMaxCount={readItemsMaxCount}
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
