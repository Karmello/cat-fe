import { useTranslation } from 'react-i18next'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'client/utils'
import { List } from 'client/components'
import { useModalDialogContext } from 'client/hooks'

import QuestionListItem from './question-list-item'

type Props = {
  activePage?: number
  isLoading?: boolean
  data: IQuestion[]
  title?: string
}

const QuestionsList = ({
  activePage = 1,
  isLoading = false,
  data = [],
  title,
}: Props) => {
  const { t } = useTranslation()

  const { toggleQuestionModal, setActiveQuestionId, setActiveQuestionNo } =
    useModalDialogContext()

  const renderItem = (item: IQuestion, i: number) => {
    const onItemClick = () => {
      if (!isLoading) {
        toggleQuestionModal(true)
        setActiveQuestionId(item._id.toString())
        setActiveQuestionNo((activePage - 1) * READ_QUESTIONS_MAX + i + 1)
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
    <List
      data={data}
      renderItem={renderItem}
      title={title}
      displayScrollTopBtn={data?.length >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS}
      isLoading={isLoading}
      noItemsMsg={t('common.info.nothingToDisplay')}
    />
  )
}

export default QuestionsList
