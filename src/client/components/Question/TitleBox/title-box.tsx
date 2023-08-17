import { useSelector } from 'react-redux'
import { Header, Divider } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { State } from 'client/utils'
import { isLoggedIn } from 'client/services'
import { useAppContext, useQuestionContext } from 'client/hooks'
import { UserAvatar } from 'client/components'

import Categories from '../Categories/categories'
import Details from '../Details/details'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './title-box.module.scss'

const TitleBox = () => {
  const { authUser } = useAppContext()
  const { currentQuestion } = useQuestionContext()
  const { accountStatus } = useSelector((state: State) => state.app)

  const displayAsTerminated = isLoggedIn(authUser) && currentQuestion.terminatedAt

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
      {authUser ? (
        <>
          <Divider />
          <Details />
        </>
      ) : null}
    </div>
  )
}

export default TitleBox
