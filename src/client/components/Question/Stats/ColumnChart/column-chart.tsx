import hexToRgba from 'hex-to-rgba'

import {
  VictoryChart,
  VictoryBar,
  VictoryLabel,
  VictoryTheme,
  VictoryAxis,
} from 'victory'

import { useLocalStorage } from 'client/services'
import { DARK_COLOR, LIGHT_COLOR, QuestionStatsData } from 'client/utils'
import { getColumnsLabels } from '../helpers'
import { SIZE_CONFIG } from '../constants'

type Props = {
  data: QuestionStatsData
  totalVotes: number
}

const ColumnChart = ({ data = [], totalVotes = 0 }: Props) => {
  const { getLastUserConfig } = useLocalStorage()

  const color = getLastUserConfig()?.theme === 'dark' ? LIGHT_COLOR : DARK_COLOR

  const getColumnColor = ({ index }: { index: number }) => {
    return hexToRgba(color, Number(data[index].votes / totalVotes))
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
      <VictoryAxis style={{ grid: { stroke: 'none' }, tickLabels: { fill: color } }} />
    </VictoryChart>
  )
}

export default ColumnChart
