import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Statistic, Loader, Segment } from 'semantic-ui-react'

import { formatNumber } from 'client/helpers'

import styles from './stats.module.scss'

type Props = {
  isLoading: boolean
  stats: {
    count: {
      users: number
      questions: number
      answers: number
    }
  }
}

const valueStyle = { fontWeight: 'bold' }
const labelStyle = { marginTop: '10px' }

const Spinner = <Loader active inline size="tiny" style={{ fontSize: 'initial' }} />

const Stats = ({ isLoading, stats }: Props) => {
  const { t } = useTranslation()

  return useMemo(() => {
    const usersLabel = t('homePage.stats.user', { returnObjects: true })[
      stats.count.users === 1 ? 'singular' : 'plural'
    ]

    const questionsLabel = t('homePage.stats.question', { returnObjects: true })[
      stats.count.questions === 1 ? 'singular' : 'plural'
    ]

    const answersLabel = t('homePage.stats.answer', { returnObjects: true })[
      stats.count.answers === 1 ? 'singular' : 'plural'
    ]

    const usersCount = formatNumber(stats.count.users)
    const questionsCount = formatNumber(stats.count.questions)
    const answersCount = formatNumber(stats.count.answers)

    const StatisticGroup = ({ horizontal = false }: { horizontal?: boolean }) => (
      <Statistic.Group size="small" widths="3" color="black" horizontal={horizontal}>
        <Statistic>
          <Statistic.Value>
            <div style={valueStyle}>{isLoading ? Spinner : usersCount}</div>
          </Statistic.Value>
          <Statistic.Label>
            <div style={labelStyle}>{usersLabel}</div>
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>
            <div style={valueStyle}>{isLoading ? Spinner : questionsCount}</div>
          </Statistic.Value>
          <Statistic.Label>
            <div style={labelStyle}>{questionsLabel}</div>
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>
            <div style={valueStyle}>{isLoading ? Spinner : answersCount}</div>
          </Statistic.Value>
          <Statistic.Label>
            <div style={labelStyle}>{answersLabel}</div>
          </Statistic.Label>
        </Statistic>
      </Statistic.Group>
    )

    return (
      <Segment className={styles.container}>
        <div className={styles.stats}>
          <div className={styles.horizontalStats}>
            <StatisticGroup horizontal />
          </div>
          <div className={styles.verticalStats}>
            <StatisticGroup />
          </div>
        </div>
      </Segment>
    )
  }, [stats, isLoading, t])
}

Stats.defaultProps = {
  stats: {
    count: {
      users: 0,
      questions: 0,
      answers: 0,
    },
  },
}

export default Stats
