import React from 'react'

import {
  Table as MaterialTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Link,
} from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import { timestampToDateTime } from 'client/helpers'
import dict from './../dictionary'

type TProps = {
  data: Array<IQuestion>
  onItemClick: (_id: string) => () => void
  hiddenColumns: number[]
}

const Table = ({ data, onItemClick, hiddenColumns }: TProps) => (
  <TableContainer component={Paper}>
    <MaterialTable aria-label="a table">
      <TableHead>
        <TableRow>
          {!hiddenColumns.includes(0) && <TableCell>{dict.table.noColLabel}</TableCell>}
          {!hiddenColumns.includes(1) && <TableCell>{dict.table.createdAtColLabel}</TableCell>}
          <TableCell>{dict.table.questionColLabel}</TableCell>
          {!hiddenColumns.includes(3) && <TableCell>{dict.table.votesColLabel}</TableCell>}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((item, i) => (
          <TableRow key={i}>
            {!hiddenColumns.includes(0) && <TableCell>{i + 1}</TableCell>}
            {!hiddenColumns.includes(1) && (
              <TableCell>{timestampToDateTime(item.timestamp)}</TableCell>
            )}
            <TableCell>
              <Link
                component="button"
                onClick={onItemClick(item._id)}
                style={{ textAlign: 'left' }}
              >
                {item.text}
              </Link>
            </TableCell>
            {!hiddenColumns.includes(3) && <TableCell>{item.totalVotes}</TableCell>}
          </TableRow>
        ))}
      </TableBody>
    </MaterialTable>
  </TableContainer>
)

export default Table
