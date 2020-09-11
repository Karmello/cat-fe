import React from 'react'
import { Header } from 'semantic-ui-react'
import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { IQuestion } from 'shared/utils/index'
import { BLACK, DARK_BROWN } from 'utils/index'
import { transformData, getColumnsLabels } from './helpers'
import dict from './dictionary'

type TProps = {
  inputData: IQuestion
  totalVotes: number
}

const ColumnChart = ({ inputData, totalVotes }: TProps) => {
  //
  const transformedData = transformData(inputData, totalVotes)
  const columnLabels = getColumnsLabels(transformedData)

  const getColumnColor = ({ index }: any) =>
    fade(DARK_BROWN, Number(transformedData[index].y) / totalVotes)

  return (
    <>
      <Header
        floated="right"
        as="h4"
        content={totalVotes + ' ' + dict.getTotalVotesText(totalVotes)}
      />
      <VictoryChart theme={VictoryTheme.material} domainPadding={{ x: 25 }}>
        <VictoryBar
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
