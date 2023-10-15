import { useTranslation } from 'react-i18next'

import { Filter, IUser } from 'atw-shared/utils'
import { Statistic, Divider } from 'client/semantic-imports'
import { formatNumber } from 'client/helpers'
import { getAccountStatus, isAccountFull } from 'client/services'
import { useAppContext, usePage } from 'client/hooks'
import { AppButton } from 'client/ui-building-blocks'

import globalStyles from 'client/styles/globals.module.scss'
import styles from './stats.module.scss'

type Props = {
  data: {
    count: {
      questions: number
      answers: number
    }
    user: IUser
  }
}

const Stats = ({ data }: Props) => {
  const { t } = useTranslation()

  const { setBrowseQuestionsPageState } = useAppContext()
  const { navigateTo } = usePage()

  const accountStatus = getAccountStatus(data?.user)

  const enableGoToQuestionsButton =
    isAccountFull(accountStatus) && data?.count.questions > 0

  const onUserQuestionsClick = () => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      tabKey: Filter.Created,
      user: data?.user,
      pageNo: 1,
    }))
    navigateTo({ path: '/browse' })
  }

  return (
    <>
      <Statistic.Group size="tiny" widths="2" color="yellow">
        <Statistic className={styles.statistic}>
          <Statistic.Value className={styles.statsValue}>
            {formatNumber(data?.count?.questions)}
          </Statistic.Value>
          <Statistic.Label className={styles.statsLabel}>
            {t('profilePage.stats.question', { count: data?.count.questions })}
          </Statistic.Label>
        </Statistic>
        <Statistic className={styles.statistic}>
          <Statistic.Value className={styles.statsValue}>
            {formatNumber(data?.count?.answers)}
          </Statistic.Value>
          <Statistic.Label className={styles.statsLabel}>
            {t('profilePage.stats.answer', { count: data?.count.answers })}
          </Statistic.Label>
        </Statistic>
      </Statistic.Group>
      <Divider section />
      <div className={globalStyles.centered}>
        <AppButton
          variant="tertiary"
          text={t('profilePage.buttons.goToQuestions')}
          disabled={!enableGoToQuestionsButton}
          onClick={onUserQuestionsClick}
        />
      </div>
    </>
  )
}

Stats.defaultProps = {
  data: {
    count: {
      questions: 0,
      answers: 0,
    },
  },
}

export default Stats
