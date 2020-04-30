import React from 'react'
import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { Typography } from '@material-ui/core'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { IQuestion } from 'shared/utils/index'
import { BLACK, DARK_BROWN } from 'utils/index'
import { getTotalVotesNum, transformData, getColumnsLabels } from './helpers'
import dict from './../../dictionary'

type TProps = {
  inputData: IQuestion
}

const ColumnChart = ({ inputData }: TProps) => {
  //
  const totalVotesNum = getTotalVotesNum(inputData)
  const transformedData = transformData(inputData, totalVotesNum)
  const columnLabels = getColumnsLabels(transformedData)

  const getColumnColor = ({ index }: any) =>
    fade(DARK_BROWN, Number(transformedData[index].y) / totalVotesNum)

  return (
    <>
      <Typography>
        <b>{totalVotesNum}</b> {dict.stats.getTotalVotesText(totalVotesNum)}
      </Typography>
      <VictoryChart theme={VictoryTheme.material} domainPadding={{ x: 25 }}>
        <VictoryBar
          animate={true}
          barWidth={23}
          categories={columnLabels}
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
          data={transformedData}
        />
      </VictoryChart>
    </>
  )
}

export default ColumnChart
