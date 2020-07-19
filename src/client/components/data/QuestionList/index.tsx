import React, { useState } from 'react'
import { Table as MaterialTable, TableBody, TableContainer, Paper } from '@material-ui/core'

import { TRemoteData } from 'utils/index'
import Item from './Item'

type TProps = {
  remoteData: TRemoteData
  onItemClick: (index: number, _id: string) => void
}

const QuestionList = ({ remoteData, onItemClick }: TProps) => {
  //
  const [selectedItemIndex, setSelectedItemIndex] = useState(-1)

  return (
    <TableContainer component={Paper}>
      <MaterialTable aria-label="a table">
        <TableBody>
          {remoteData.questions.data.map((item, i) => (
            <Item
              key={i}
              index={i}
              selected={selectedItemIndex === i}
              data={item}
              loggedIn={Boolean(remoteData.user)}
              onClick={(index, _id) => {
                setSelectedItemIndex(index)
                onItemClick(index, _id)
              }}
            />
          ))}
        </TableBody>
      </MaterialTable>
    </TableContainer>
  )
}

export default QuestionList
