import { useDispatch } from 'react-redux'
import { Placeholder, Divider, Header } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { usePage } from 'client/hooks'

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

  return (
    <>
      <div style={{ height: 15 }}>
        {isLoading && (
          <Placeholder fluid>
            <Placeholder.Line />
          </Placeholder>
        )}
      </div>
      {title && (
        <Header as="h4" color="blue">
          {title}
        </Header>
      )}
      <Divider hidden />
      <div
        style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'space-around' }}
      >
        {data.map((item: IQuestion, i) => {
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
        })}
      </div>
    </>
  )
}

export default QuestionsList
