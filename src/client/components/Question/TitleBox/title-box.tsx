import { useSelector } from 'react-redux'
import { Header, Divider } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { State } from 'client/utils'
import { isLoggedIn } from 'client/services'
import { useQuestionContext } from 'client/hooks'
import { UserAvatar } from 'client/components'

import Categories from '../Categories/categories'
import Details from '../Details/details'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './title-box.module.scss'

const TitleBox = () => {
  const { currentQuestion } = useQuestionContext()
  const { user } = useSelector((state: State) => state.api)
  const { accountStatus } = useSelector((state: State) => state.app)

  const displayAsTerminated = isLoggedIn(user) && currentQuestion.terminatedAt

  const onAvatarClick = () => {
    window.open('/profile?_id=' + currentQuestion.creatorId, '_blank')
  }

  return (
    <div className={styles.titleBox}>
      <div className={styles.top}>
        <div>
          <Categories />
          <Header
            as="h3"
            className={globalStyles.text}
            style={{ textDecoration: displayAsTerminated ? 'line-through' : 'initial' }}
          >
            {currentQuestion.text}
          </Header>
        </div>
        <div>
          <UserAvatar
            userId={String(currentQuestion.creatorId)}
            size="M"
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
      </div>
      {user ? (
        <>
          <Divider />
          <Details />
        </>
      ) : null}
    </div>
  )
}

export default TitleBox
