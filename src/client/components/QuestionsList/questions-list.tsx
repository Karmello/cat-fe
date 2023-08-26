import { useTranslation } from 'react-i18next'

import { IQuestion } from 'atw-shared/utils'
import { SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'client/utils'
import { List, QuestionModal } from 'client/components'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import QuestionListItem from './question-list-item'

type Props = {
  activePage?: number
  isFetchingList?: boolean
  questionsData: TQuestionsData
  title?: string
  readItemsMaxCount: number
}

const QuestionsList = ({
  activePage,
  isFetchingList = false,
  questionsData = { count: 0, data: [] },
  title,
  readItemsMaxCount,
}: Props) => {
  const { t } = useTranslation()

  const { listActiveQuestionId, setListActiveQuestionId, setBrowseQuestionsPageState } =
    useAppContext()

  const { showQuestionModal, toggleQuestionModal } = useModalDialogContext()

  const onPageNoChange = (pageNo: number) => {
    if (!isFetchingList) {
      setBrowseQuestionsPageState(state => ({ ...state, pageNo }))
    }
  }

  const renderItem = (item: IQuestion, i: number) => {
    const onItemClick = () => {
      if (!isFetchingList) {
        setListActiveQuestionId(item._id.toString())
        toggleQuestionModal(true)
      }
    }

    return (
      <QuestionListItem
        key={i}
        activePage={activePage}
        item={item}
        isLoading={isFetchingList}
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
        isLoading={isFetchingList}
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
