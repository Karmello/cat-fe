import { useDispatch } from 'react-redux'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { ModalName, SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { usePage } from 'client/hooks'
import { List } from 'client/components'

import ListItem from './list-item'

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
  const { navigateTo } = usePage()
  const dispatch = useDispatch()

  const mapCallback = (item: IQuestion, i: number) => {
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
      <div
        key={i}
        style={{
          flexGrow: 1,
          flexBasis: '33%',
          minWidth: '300px',
          maxWidth: '400px',
        }}
      >
        <div style={{ height: '100%' }}>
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
      isLoading={isLoading}
      data={data}
      title={title}
      mapCallback={mapCallback}
      displayScrollTopBtn={data?.length >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS}
    />
  )
}

export default QuestionsList
