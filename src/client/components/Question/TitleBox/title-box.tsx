import { Header, Divider } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { getAccountStatus } from 'client/services'
import { useAppContext, useQuestionContext } from 'client/hooks'
import { UserAvatar } from 'client/components'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import Categories from '../Categories/categories'
import Details from '../Details/details'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './title-box.module.scss'

type Props = {
  questionsData?: TQuestionsData
}

const TitleBox = ({ questionsData }: Props) => {
  const { authUser } = useAppContext()
  const { currentQuestion } = useQuestionContext()

  const accountStatus = getAccountStatus(authUser)

  const displayAsTerminated = authUser && currentQuestion.terminatedAt

  const onAvatarClick = () => {
    window.open('/profile?_id=' + currentQuestion.creatorId, '_blank')
  }

  return (
    <div className={styles.titleBox}>
      <div className={styles.top}>
        <div>
          <Header
            as="h3"
            className={globalStyles.text}
            style={{ textDecoration: displayAsTerminated ? 'line-through' : 'initial' }}
          >
            {currentQuestion.text}
          </Header>
          <Divider hidden />
          <Categories />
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
          <Details questionsData={questionsData} />
        </>
      ) : null}
    </div>
  )
}

export default TitleBox
