import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { IQuestion } from 'atw-shared/utils'
import { SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'client/utils'
import { List, QuestionModal } from 'client/components'
import { useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import QuestionListItem from './question-list-item'

type Props = {
  activePage?: number
  isLoading?: boolean
  questionsData: TQuestionsData
  title?: string
}

const QuestionsList = ({
  activePage = 1,
  isLoading = false,
  questionsData = { count: 0, data: [] },
  title,
}: Props) => {
  const { t } = useTranslation()

  const [questionId, setQuestionId] = useState<string>(null)

  const { showQuestionModal, toggleQuestionModal } = useModalDialogContext()

  const renderItem = (item: IQuestion, i: number) => {
    const onItemClick = () => {
      if (!isLoading) {
        setQuestionId(item._id.toString())
        toggleQuestionModal(true)
      }
    }

    return (
      <QuestionListItem
        key={i}
        activePage={activePage}
        item={item}
        isLoading={isLoading}
        onItemClick={onItemClick}
      />
    )
  }

  return (
    <>
      <List
        data={questionsData.data}
        renderItem={renderItem}
        title={title}
        displayScrollTopBtn={
          questionsData.data?.length >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS
        }
        isLoading={isLoading}
        noItemsMsg={t('common.info.nothingToDisplay')}
      />
      {showQuestionModal && (
        <>
          <QuestionModal
            questionId={questionId}
            setQuestionId={setQuestionId}
            questionsData={questionsData}
            isFetching={isLoading}
          />
        </>
      )}
    </>
  )
}

export default QuestionsList
