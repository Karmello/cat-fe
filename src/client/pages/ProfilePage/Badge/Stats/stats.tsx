import { Statistic } from 'semantic-ui-react'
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
      <Statistic>
        <Statistic.Value className={styles.statsValue}>
          {formatNumber(count?.questions)}
        </Statistic.Value>
        <Statistic.Label className={styles.statsLabel}>
          {
            t('profilePage.stats.question', { returnObjects: true })[
              count?.questions === 1 ? 'singular' : 'plural'
            ]
          }
        </Statistic.Label>
      </Statistic>
      <Statistic>
        <Statistic.Value className={styles.statsValue}>
          {formatNumber(count?.answers)}
        </Statistic.Value>
        <Statistic.Label className={styles.statsLabel}>
          {
            t('profilePage.stats.answer', { returnObjects: true })[
              count?.answers === 1 ? 'singular' : 'plural'
            ]
          }
        </Statistic.Label>
      </Statistic>
    </Statistic.Group>
  )
}

export default Stats
