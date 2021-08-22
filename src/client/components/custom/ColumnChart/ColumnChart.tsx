import React from 'react'
import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { BLACK, DARK_BROWN, TQuestionStatsData } from 'utils/index'

import { getColumnsLabels } from './helpers'

type TProps = {
  data: TQuestionStatsData
  totalVotes: number
}

const ColumnChart = ({ data = [], totalVotes = 0 }: TProps) => {
  //
  const getColumnColor = ({ index }: any) =>
    fade(DARK_BROWN, Number(data[index].votes / totalVotes))

  return (
    <VictoryChart theme={VictoryTheme.material} domainPadding={{ x: 25 }} width={650} height={250}>
      <VictoryBar
        barWidth={50}
        categories={getColumnsLabels(data)}
        labelComponent={<VictoryLabel />}
        style={{
          data: {
            fill: getColumnColor,
            stroke: BLACK,
            fillOpacity: 1,
          },
          labels: {
            fill: BLACK,
            fontSize: '10px',
          },
        }}
        data={data.map(item => item.chart)}
      />
    </VictoryChart>
  )
}

export default ColumnChart
