import hexToRgba from 'hex-to-rgba'

import {
  VictoryChart,
  VictoryBar,
  VictoryLabel,
  VictoryTheme,
  VictoryAxis,
} from 'victory'

import { getLocalLastUserConfig } from 'client/services'
import { DARK_COLOR, LIGHT_COLOR, QuestionStatsData } from 'client/utils'
import { getColumnsLabels } from '../helpers'
import { SIZE_CONFIG } from '../constants'

const ANIMATION_DURATION = 300

type Props = {
  data: QuestionStatsData
  totalVotes: number
}

const ColumnChart = ({ data = [], totalVotes = 0 }: Props) => {
  const color = getLocalLastUserConfig().theme === 'dark' ? LIGHT_COLOR : DARK_COLOR

  const getColumnColor = ({ index }: { index: number }) => {
    if (!data[index]) return
    return hexToRgba(color, Number(data[index].votes / totalVotes))
  }

  const style = {
    fontFamily: "Lato,'Helvetica Neue',Arial,Helvetica,sans-serif",
    fontWeight: 'bold',
    fontSize: '15px',
  }

  VictoryTheme.material.axis.style.tickLabels = {
    ...VictoryTheme.material.axis.style.tickLabels,
    ...style,
  }

  const columnLabels = getColumnsLabels(data)

  return (
    <VictoryChart
      theme={VictoryTheme.material}
      domainPadding={{ x: 25 }}
      width={SIZE_CONFIG[data.length - 1]}
      height={300}
      animate={{
        duration: ANIMATION_DURATION,
        easing: 'linear',
        onLoad: { duration: ANIMATION_DURATION },
        onEnter: { duration: ANIMATION_DURATION },
        onExit: { duration: ANIMATION_DURATION },
      }}
    >
      <VictoryBar
        labelComponent={<VictoryLabel />}
        barWidth={50}
        categories={columnLabels}
        data={data.map(item => item.chart)}
        labels={({ datum }) => {
          const numOfVotes = datum.y.split('x')[0]
          const percentage = Number(((numOfVotes / totalVotes) * 100).toFixed(1))
          return percentage + '%'
        }}
        style={{
          data: {
            fill: getColumnColor,
          },
          labels: {
            fill: color,
            ...style,
          },
        }}
      />
      <VictoryAxis style={{ grid: { stroke: 'none' }, tickLabels: { fill: color } }} />
    </VictoryChart>
  )
}

export default ColumnChart
