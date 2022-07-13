import React from 'react'
import { VictoryChart, VictoryBar, VictoryLabel, VictoryTheme } from 'victory'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { BLACK, DARK_BROWN, TQuestionStatsData } from 'utils/index'

import { getColumnsLabels } from './helpers'

type TProps = {
  data: TQuestionStatsData
  totalVotes: number
  setHighlightedRowNo: (rowNo: number) => void
}

const style = {
  fontFamily: "Lato,'Helvetica Neue',Arial,Helvetica,sans-serif;",
  fontSize: '11px',
  fontWeight: 'bold',
}

VictoryTheme.material.axis.style.tickLabels = {
  ...VictoryTheme.material.axis.style.tickLabels,
  ...style,
}

const ColumnChart = ({ data = [], totalVotes = 0, setHighlightedRowNo }: TProps) => {
  //
  const getColumnColor = ({ index }: { index: number }) => fade(DARK_BROWN, Number(data[index].votes / totalVotes))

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
            ...style,
          },
        }}
        data={data.map(item => item.chart)}
        events={[
          {
            target: 'data',
            eventHandlers: {
              onMouseEnter: () => {
                return [
                  {
                    mutation: props => {
                      // eslint-disable-next-line react/prop-types
                      setHighlightedRowNo(Number(props.datum.x))
                    },
                  },
                ]
              },
              onMouseLeave: () => {
                return [
                  {
                    mutation: () => {
                      setHighlightedRowNo(null)
                    },
                  },
                ]
              },
            },
          },
        ]}
      />
    </VictoryChart>
  )
}

export default ColumnChart
