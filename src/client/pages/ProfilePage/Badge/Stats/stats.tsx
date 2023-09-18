import { Statistic } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import { formatNumber } from 'client/helpers'

import styles from './stats.module.scss'

type Props = {
  count: {
    questions: number
    answers: number
  }
}

const Stats = ({ count }: Props) => {
  const { t } = useTranslation()

  return (
    <Statistic.Group size="tiny" widths="2" color="yellow">
      <Statistic className={styles.statistic}>
        <Statistic.Value className={styles.statsValue}>
          {formatNumber(count?.questions)}
        </Statistic.Value>
        <Statistic.Label className={styles.statsLabel}>
          {t('profilePage.stats.question', { count: count.questions })}
        </Statistic.Label>
      </Statistic>
      <Statistic className={styles.statistic}>
        <Statistic.Value className={styles.statsValue}>
          {formatNumber(count?.answers)}
        </Statistic.Value>
        <Statistic.Label className={styles.statsLabel}>
          {t('profilePage.stats.answer', { count: count.answers })}
        </Statistic.Label>
      </Statistic>
    </Statistic.Group>
  )
}

Stats.defaultProps = {
  count: {
    questions: 0,
    answers: 0,
  },
}

export default Stats
