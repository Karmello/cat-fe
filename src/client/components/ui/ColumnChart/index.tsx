import React from 'react'
import { Header } from 'semantic-ui-react'
import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { IQuestion } from 'shared/utils/index'
import { BLACK, DARK_BROWN } from 'utils/index'
import dict from 'dictionary/index'

import { transformData, getColumnsLabels } from './helpers'

type TProps = {
  inputData: IQuestion
  totalVotes: number
}

const ColumnChart = ({ inputData, totalVotes }: TProps) => {
  //
  const transformedData = transformData(inputData, totalVotes)
  const columnLabels = getColumnsLabels(transformedData)

  const getColumnColor = ({ index }: any) => {
    const y = transformedData[index].y
    return fade(DARK_BROWN, Number(y.substr(0, y.length - 1)) / totalVotes)
  }

  return (
    <>
      <Header as="h4" content={dict.modals.question.content.totalVotes(totalVotes)} />
      <div style={{ position: 'relative', top: '-20px' }}>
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
      </div>
    </>
  )
}

export default ColumnChart
