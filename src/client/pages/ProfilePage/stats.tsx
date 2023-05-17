import { Statistic } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { formatNumber } from 'client/helpers'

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
        <Statistic.Value style={{ fontWeight: 'bold' }}>
          {formatNumber(count?.questions)}
        </Statistic.Value>
        <Statistic.Label>
          <div style={{ marginTop: '10px' }}>
            {
              t('profilePage.stats.question', { returnObjects: true })[
                count?.questions === 1 ? 'singular' : 'plural'
              ]
            }
          </div>
        </Statistic.Label>
      </Statistic>
      <Statistic>
        <Statistic.Value style={{ fontWeight: 'bold' }}>
          {formatNumber(count?.answers)}
        </Statistic.Value>
        <Statistic.Label>
          <div style={{ marginTop: '10px' }}>
            {
              t('profilePage.stats.answer', { returnObjects: true })[
                count?.answers === 1 ? 'singular' : 'plural'
              ]
            }
          </div>
        </Statistic.Label>
      </Statistic>
    </Statistic.Group>
  )
}

export default Stats
