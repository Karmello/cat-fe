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
  showNoCol: boolean
}

const Table = ({ data, onItemClick, showNoCol }: TProps) => (
  <TableContainer component={Paper}>
    <MaterialTable aria-label="a table">
      <TableHead>
        <TableRow>
          {showNoCol && <TableCell>{dict.table.noColLabel}</TableCell>}
          <TableCell>{dict.table.createdAtColLabel}</TableCell>
          <TableCell>{dict.table.questionColLabel}</TableCell>
          <TableCell>Votes</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((item, i) => (
          <TableRow key={i}>
            {showNoCol && <TableCell>{i + 1}</TableCell>}
            <TableCell>{timestampToDateTime(item.timestamp)}</TableCell>
            <TableCell>
              <Link
                component="button"
                onClick={onItemClick(item._id)}
                style={{ textAlign: 'left' }}
              >
                {item.text}
              </Link>
            </TableCell>
            <TableCell>{item.totalVotes}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </MaterialTable>
  </TableContainer>
)

export default Table
