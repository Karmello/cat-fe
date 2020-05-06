import React, { useState } from 'react'

import { Table as MaterialTable, TableBody, TableContainer, Paper } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import Item from './Item'

type TProps = {
  data: IQuestion[]
  onItemClick: (index: number, _id: string) => void
}

const Table = ({ data, onItemClick }: TProps) => {
  //
  const [selectedItemIndex, setSelectedItemIndex] = useState(-1)

  return (
    <TableContainer component={Paper}>
      <MaterialTable aria-label="a table">
        <TableBody>
          {data.map((item, i) => (
            <Item
              key={i}
              index={i}
              selected={selectedItemIndex === i}
              data={item}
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

export default Table
