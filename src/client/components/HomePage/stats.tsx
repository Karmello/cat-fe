import React from 'react'
import { Statistic } from 'semantic-ui-react'

import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  stats: {
    count: {
      users: number
      questions: number
      answers: number
    }
  }
}

const HomePageStats = ({ stats }: TProps) => (
  <Statistic.Group size="tiny" widths="3" color="yellow">
    <Statistic>
      <Statistic.Value>{formatNumber(stats.count.users)}</Statistic.Value>
      <Statistic.Label>
        <div style={{ marginTop: '10px' }}>
          {dict.homePage.stats.user[stats.count.users === 1 ? 'singular' : 'plural']}
        </div>
      </Statistic.Label>
    </Statistic>
    <Statistic>
      <Statistic.Value>{formatNumber(stats.count.questions)}</Statistic.Value>
      <Statistic.Label>
        <div style={{ marginTop: '10px' }}>
          {dict.homePage.stats.question[stats.count.questions === 1 ? 'singular' : 'plural']}
        </div>
      </Statistic.Label>
    </Statistic>
    <Statistic>
      <Statistic.Value>{formatNumber(stats.count.answers)}</Statistic.Value>
      <Statistic.Label>
        <div style={{ marginTop: '10px' }}>
          {dict.homePage.stats.answer[stats.count.answers === 1 ? 'singular' : 'plural']}
        </div>
      </Statistic.Label>
    </Statistic>
  </Statistic.Group>
)

export default HomePageStats
