import { useMemo } from 'react'
import { Statistic } from 'semantic-ui-react'

import { formatNumber } from 'client/helpers'
import dict from 'client/dictionary'

type Props = {
  stats: {
    count: {
      users: number
      questions: number
      answers: number
    }
  }
}

const labelStyle = { marginTop: '10px' }

const Stats = ({ stats }: Props) => {
  return useMemo(() => {
    const usersLabel =
      dict.homePage.stats.user[stats.count.users === 1 ? 'singular' : 'plural']

    const questionsLabel =
      dict.homePage.stats.question[stats.count.questions === 1 ? 'singular' : 'plural']

    const answersLabel =
      dict.homePage.stats.answer[stats.count.answers === 1 ? 'singular' : 'plural']

    const usersCount = formatNumber(stats.count.users)
    const questionsCount = formatNumber(stats.count.questions)
    const answersCount = formatNumber(stats.count.answers)

    return (
      <Statistic.Group size="tiny" widths="3" color="yellow">
        <Statistic>
          <Statistic.Value>{usersCount}</Statistic.Value>
          <Statistic.Label>
            <div style={labelStyle}>{usersLabel}</div>
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{questionsCount}</Statistic.Value>
          <Statistic.Label>
            <div style={labelStyle}>{questionsLabel}</div>
          </Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{answersCount}</Statistic.Value>
          <Statistic.Label>
            <div style={labelStyle}>{answersLabel}</div>
          </Statistic.Label>
        </Statistic>
      </Statistic.Group>
    )
  }, [stats])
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
