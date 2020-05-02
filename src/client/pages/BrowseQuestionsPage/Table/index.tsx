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

import { timestampToDateTime } from 'client/helpers'
import dict from './../dictionary'

const Table = ({ data, onItemClick }) => (
  <TableContainer component={Paper}>
    <MaterialTable aria-label="a table">
      <TableHead>
        <TableRow>
          <TableCell>{dict.table.createdAtColLabel}</TableCell>
          <TableCell>{dict.table.questionColLabel}</TableCell>
          <TableCell>Votes</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((item, i) => (
          <TableRow key={i}>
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
            <TableCell>
              {item.answers.reduce((acc, current) => (acc += current.votesInfo.length), 0)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </MaterialTable>
  </TableContainer>
)

export default Table
