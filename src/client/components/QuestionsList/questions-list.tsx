import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { ModalName, SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { usePage } from 'client/hooks'
import { List } from 'client/components'

import ListItem from './list-item'
import styles from './question-list.modules.scss'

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
  const dispatch = useDispatch()
  const { navigateTo } = usePage()

  const renderItem = (item: IQuestion, i: number) => {
    const onItemClick = () =>
      !isLoading &&
      dispatch(
        toggleModal(
          ModalName.QuestionModal,
          true,
          item._id.toString(),
          (activePage - 1) * READ_QUESTIONS_MAX + i + 1
        )
      )

    const onAvatarClick = () =>
      !isLoading &&
      navigateTo({
        path: '/profile',
        query: { _id: item.creatorId.toString() },
        blockIfReqOn: true,
      })

    return (
      <div key={i} className={styles.questionList}>
        <div className={styles.listItemContainer}>
          <ListItem
            activePage={activePage}
            item={item}
            onItemClick={onItemClick}
            onAvatarClick={onAvatarClick}
          />
        </div>
      </div>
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
