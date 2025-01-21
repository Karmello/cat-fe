import { AccountStatus, IQuestion } from 'cat-shared/utils'
import { AppDivider, AppHeader } from 'client/ui-building-blocks'
import { getAccountStatus } from 'client/services'
import { useAppContext } from 'client/hooks'
import { UserAvatar } from 'client/components'
import { type TGetQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import {
  QuestionMetaChips,
  QuestionMetaText,
  QuestionMetaBtns,
} from 'client/components/Question'

import styles from './question-meta.module.scss'

type Props = {
  question: IQuestion
  questionsData?: TGetQuestionsData
}

export const QuestionMeta = ({ question, questionsData }: Props) => {
  const { authUser } = useAppContext()

  const accountStatus = getAccountStatus(authUser)

  const onAvatarClick = () => {
    window.open('/profile?_id=' + question.creatorId, '_blank')
  }

  return (
    <div className={styles.questionMeta}>
      <div className={styles.flex}>
        <div>
          <QuestionMetaChips question={question} />
          {question && question._id ? (
            <>
              <AppDivider size="xxsmall" />
              <QuestionMetaText question={question} questionsData={questionsData} />
              <AppDivider size="medium" />
              <AppHeader text={question.text} size="large" />
              <AppDivider size="xsmall" />
              <QuestionMetaBtns question={question} />
            </>
          ) : null}
        </div>
        <div>
          <UserAvatar
            userId={question?.creatorId?.toString()}
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
      </div>
    </div>
  )
}
