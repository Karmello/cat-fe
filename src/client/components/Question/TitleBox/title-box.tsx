import { Header, Divider } from 'semantic-ui-react'

import { AccountStatus, IQuestion } from 'atw-shared/utils'
import { getAccountStatus } from 'client/services'
import { useAppContext, usePage } from 'client/hooks'
import { UserAvatar } from 'client/components'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import Categories from '../Categories/categories'
import Details from '../Details/details'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './title-box.module.scss'

type Props = {
  question: IQuestion
  questionsData?: TQuestionsData
}

const TitleBox = ({ question, questionsData }: Props) => {
  const { authUser } = useAppContext()
  const { navigateTo } = usePage()

  const accountStatus = getAccountStatus(authUser)

  const displayAsTerminated = authUser && question?.terminatedAt

  const onAvatarClick = () => {
    navigateTo({ path: '/profile', query: { _id: question.creatorId.toString() } })
  }

  return (
    <div className={styles.titleBox}>
      <div className={styles.top}>
        <div>
          {question && (
            <>
              <Header
                as="h3"
                className={globalStyles.text}
                style={{
                  textDecoration: displayAsTerminated ? 'line-through' : 'initial',
                }}
              >
                {question?.text}
              </Header>
              <Divider hidden />
              <Categories question={question} />
            </>
          )}
        </div>
        <div>
          <UserAvatar
            userId={String(question?.creatorId)}
            size="M"
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
      </div>
      {question && authUser ? (
        <>
          <Divider />
          <Details question={question} questionsData={questionsData} />
        </>
      ) : null}
    </div>
  )
}

export default TitleBox
