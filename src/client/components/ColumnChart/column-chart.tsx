import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { alpha } from '@material-ui/core/styles'

import { BLACK, GREEN, QuestionStatsData } from 'client/utils'

import { getColumnsLabels } from './helpers'
import { useLayoutEffect, useState } from 'react'

type Props = {
  data: QuestionStatsData
  totalVotes: number
}

const style = {
  fontFamily: "Lato,'Helvetica Neue',Arial,Helvetica,sans-serif",
  fontSize: '15px',
  fontWeight: 'bold',
}

VictoryTheme.material.axis.style.tickLabels = {
  ...VictoryTheme.material.axis.style.tickLabels,
  ...style,
}

const ColumnChart = ({ data = [], totalVotes = 0 }: Props) => {
  const [width, setWidth] = useState<number>(0)

  useLayoutEffect(() => {
    const updateSize = () => {
      setWidth(document.getElementById('question-stats-list').clientWidth)
    }
    window.addEventListener('resize', updateSize)
    updateSize()
    return () => {
      window.removeEventListener('resize', updateSize)
    }
  }, [])

  const getColumnColor = ({ index }: { index: number }) => {
    return alpha(GREEN, Number(data[index].votes / totalVotes))
  }

  return (
    <VictoryChart
      theme={VictoryTheme.material}
      domainPadding={{ x: (width - 100) / data.length / 2 }}
      width={width}
      height={400}
    >
      <VictoryBar
        barWidth={(width - 100) / data.length}
        categories={getColumnsLabels(data)}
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
