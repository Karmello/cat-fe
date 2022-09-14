import { useLayoutEffect, useState } from 'react'
import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { alpha } from '@material-ui/core/styles'

import { BLACK, GREEN, QuestionStatsData } from 'client/utils'
import { getColumnsLabels } from './helpers'

type Props = {
  data: QuestionStatsData
  totalVotes: number
}

const style = {
  fontFamily: "Lato,'Helvetica Neue',Arial,Helvetica,sans-serif",
  fontSize: '15px',
  fontWeight: 'bold',
}

const MAX_BAR_WIDTH = 125

VictoryTheme.material.axis.style.tickLabels = {
  ...VictoryTheme.material.axis.style.tickLabels,
  ...style,
}

const ColumnChart = ({ data = [], totalVotes = 0 }: Props) => {
  const [width, setWidth] = useState<number>(0)

  useLayoutEffect(() => {
    const element = document.getElementById('question-stats-list')
    const updateSize = () => {
      setWidth(element.clientWidth)
    }
    window.addEventListener('resize', updateSize)
    updateSize()
    return () => {
      window.removeEventListener('resize', updateSize)
    }
  }, [data])

  const getColumnColor = ({ index }: { index: number }) => {
    return alpha(GREEN, Number(data[index].votes / totalVotes))
  }

  const columnLabels = getColumnsLabels(data)

  const barWidth = (width - 100) / data.length / 1.5

  return (
    <VictoryChart
      theme={VictoryTheme.material}
      domainPadding={{ x: (width - 100) / data.length / 1.5 }}
      width={width}
      height={400}
    >
      <VictoryBar
        barWidth={barWidth <= MAX_BAR_WIDTH ? barWidth : MAX_BAR_WIDTH}
        categories={columnLabels}
        labelComponent={<VictoryLabel />}
        style={{
          data: {
            fill: getColumnColor,
          },
          labels: {
            fill: BLACK,
            ...style,
          },
        }}
        data={data.map(item => item.chart)}
      />
    </VictoryChart>
  )
}

export default ColumnChart
