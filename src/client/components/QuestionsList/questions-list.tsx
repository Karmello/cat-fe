import { useDispatch } from 'react-redux'
import { Placeholder, Divider } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { PageKey, ModalName, FormName, QUESTION_LIST_ITEM_SHOW_DELAY } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useStoreData, usePage } from 'client/hooks'

import ListItem from './list-item'

type Props = {
  activePage?: number
  isLoading?: boolean
  data: IQuestion[]
}

const QuestionsList = ({ activePage = 1, isLoading = false, data = [] }: Props) => {
  const { form } = useStoreData()
  const { navigateTo } = usePage()
  const dispatch = useDispatch()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  return (
    <>
      <div style={{ height: '15px' }}>
        {isLoading && (
          <Placeholder fluid>
            <Placeholder.Line />
          </Placeholder>
        )}
      </div>
      <Divider hidden />
      <div
        style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'space-around' }}
      >
        {!isLoading &&
          data.map((item: IQuestion, i) => {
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
              navigateTo(PageKey.ProfilePage, { _id: item.creatorId.toString() })

            let key = `${browseQuestionsForm.filter}_${item._id}`
            if (browseQuestionsForm.userFilter) {
              key += `_${browseQuestionsForm.userFilter._id}`
            }

            return (
              <div
                key={key}
                style={{
                  flexGrow: 1,
                  flexBasis: '33%',
                  minWidth: '300px',
                  maxWidth: '400px',
                }}
              >
                <div style={{ cursor: 'pointer', height: '100%' }} onClick={onItemClick}>
                  <ListItem
                    index={i}
                    activePage={activePage}
                    animationDelay={Math.round(
                      QUESTION_LIST_ITEM_SHOW_DELAY /
                        (data.length < READ_QUESTIONS_MAX
                          ? data.length
                          : READ_QUESTIONS_MAX)
                    )}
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
