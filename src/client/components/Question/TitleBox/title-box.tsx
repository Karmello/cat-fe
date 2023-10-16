import classNames from 'classnames'

import { Divider } from 'client/semantic-imports'
import { AccountStatus, IQuestion } from 'atw-shared/utils'
import { Size } from 'client/ui-building-blocks'
import { getAccountStatus } from 'client/services'
import { useAppContext } from 'client/hooks'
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

  const accountStatus = getAccountStatus(authUser)

  const displayAsTerminated = authUser && question?.terminatedAt

  const onAvatarClick = () => {
    window.open('/profile?_id=' + question.creatorId, '_blank')
  }

  return (
    <div className={styles.titleBox}>
      <Categories question={question} />
      <div className={styles.flex}>
        <div>
          {question && (
            <>
              <div
                className={classNames(globalStyles.text, styles.text)}
                style={{
                  textDecoration: displayAsTerminated ? 'line-through' : 'initial',
                }}
              >
                {question?.text}
              </div>
            </>
          )}
        </div>
        <div>
          <UserAvatar
            userId={question?.creatorId?.toString()}
            size={Size.M}
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
      </div>
      {question && question._id ? (
        <>
          <Divider hidden />
          <Divider />
          <Details question={question} questionsData={questionsData} />
        </>
      ) : null}
    </div>
  )
}

export default TitleBox
