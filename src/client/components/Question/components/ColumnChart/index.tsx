import React from 'react'
import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { Typography } from '@material-ui/core'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { IQuestion } from 'shared/utils/index'
import { BLACK, DARK_BROWN } from 'utils/index'
import { transformData, getColumnsLabels } from './helpers'
import dict from './../../dictionary'

type TProps = {
  inputData: IQuestion
}

const ColumnChart = ({ inputData }: TProps) => {
  //
  const transformedData = transformData(inputData, inputData.meta.totalVotes)
  const columnLabels = getColumnsLabels(transformedData)

  const getColumnColor = ({ index }: any) =>
    fade(DARK_BROWN, Number(transformedData[index].y) / inputData.meta.totalVotes)

  return (
    <>
      <Typography>
        <b>{inputData.meta.totalVotes}</b> {dict.stats.getTotalVotesText(inputData.meta.totalVotes)}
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
