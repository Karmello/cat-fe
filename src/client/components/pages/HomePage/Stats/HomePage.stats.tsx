import React from 'react'
import { Statistic } from 'semantic-ui-react'

import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

export default ({ stats }) => (
  <Statistic.Group size="tiny" widths="3" color="yellow">
    <Statistic>
      <Statistic.Value>{formatNumber(stats.count.users)}</Statistic.Value>
      <Statistic.Label>
        {dict.homePage.stats.user[stats.count.users === 1 ? 'singular' : 'plural']}
      </Statistic.Label>
    </Statistic>
    <Statistic>
      <Statistic.Value>{formatNumber(stats.count.questions)}</Statistic.Value>
      <Statistic.Label>
        {dict.homePage.stats.question[stats.count.questions === 1 ? 'singular' : 'plural']}
      </Statistic.Label>
    </Statistic>
    <Statistic>
      <Statistic.Value>{formatNumber(stats.count.answers)}</Statistic.Value>
      <Statistic.Label>
        {dict.homePage.stats.answer[stats.count.answers === 1 ? 'singular' : 'plural']}
      </Statistic.Label>
    </Statistic>
  </Statistic.Group>
)
