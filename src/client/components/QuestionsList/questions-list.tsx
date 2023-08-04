import { useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { ModalName, SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { usePage } from 'client/services'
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
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const { navigateTo } = usePage()

  const authUser = useSelector((state: State) => state.api.user)
  const filterUser = useSelector((state: State) => state.page.BROWSE_QUESTIONS_PAGE.user)

  const activeQuestionsFilter = useSelector(
    (state: State) => state.page.BROWSE_QUESTIONS_PAGE.tab
  )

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

  const noItemMsg =
    pathname === '/browse'
      ? filterUser && authUser && filterUser.id.toString() !== authUser._id.toString()
        ? t('questionsList.noItemsMsgs.otherUser', { username: filterUser.username })
        : t('questionsList.noItemsMsgs', { returnObjects: true })[activeQuestionsFilter]
      : undefined

  return (
    <List
      data={data}
      renderItem={renderItem}
      title={title}
      displayScrollTopBtn={data?.length >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS}
      isLoading={isLoading}
      noItemsMsg={noItemMsg}
    />
  )
}

export default QuestionsList
