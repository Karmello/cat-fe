import {
  VictoryChart,
  VictoryBar,
  VictoryLabel,
  VictoryTheme,
  VictoryAxis,
} from 'victory'

import { alpha } from '@material-ui/core/styles'

import { useLocalStorage } from 'client/hooks'
import { DARK_COLOR, LIGHT_COLOR, QuestionStatsData } from 'client/utils'
import { getColumnsLabels } from '../helpers'
import { SIZE_CONFIG } from '../constants'

type Props = {
  data: QuestionStatsData
  totalVotes: number
}

const ColumnChart = ({ data = [], totalVotes = 0 }: Props) => {
  const { getItem } = useLocalStorage()

  const color = getItem('THEME') === 'dark' ? LIGHT_COLOR : DARK_COLOR

  const getColumnColor = ({ index }: { index: number }) => {
    return alpha(color, Number(data[index].votes / totalVotes))
  }

  const style = {
    fontFamily: "Lato,'Helvetica Neue',Arial,Helvetica,sans-serif",
    fontWeight: 'bold',
    fontSize: SIZE_CONFIG[data.length].fontSize + 'px',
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
      width={SIZE_CONFIG[data.length].chartWidth}
      height={300}
    >
      <VictoryBar
        barWidth={50}
        categories={columnLabels}
        labelComponent={<VictoryLabel />}
        style={{
          data: {
            fill: getColumnColor,
          },
          labels: {
            fill: color,
            ...style,
          },
        }}
        data={data.map(item => item.chart)}
      />
      {/* <VictoryAxis
        dependentAxis
        style={{ tickLabels: { fill: color }, grid: { stroke: DARK_COLOR } }}
      /> */}
      <VictoryAxis style={{ grid: { stroke: 'none' }, tickLabels: { fill: color } }} />
    </VictoryChart>
  )
}

export default ColumnChart
