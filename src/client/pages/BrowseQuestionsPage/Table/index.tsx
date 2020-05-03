import React from 'react'

import { Table as MaterialTable, TableBody, TableContainer, Paper } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import Item from './Item'

type TProps = {
  data: IQuestion[]
  onItemClick: (_id: string) => () => void
}

const Table = ({ data, onItemClick }: TProps) => (
  <TableContainer component={Paper}>
    <MaterialTable aria-label="a table">
      <TableBody>
        {data.map((item, i) => (
          <Item key={i} index={i} data={item} onClick={onItemClick} />
        ))}
      </TableBody>
    </MaterialTable>
  </TableContainer>
)

export default Table
