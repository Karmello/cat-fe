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

import useStyles from './../styles'

const Table = ({ data, onItemClick }) => {
  //
  const classes = useStyles()

  return (
    <TableContainer component={Paper}>
      <MaterialTable className={classes.table} aria-label="a table">
        <TableHead>
          <TableRow>
            <TableCell>No.</TableCell>
            <TableCell style={{ width: '100%' }}>Question</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, i) => (
            <TableRow key={i}>
              <TableCell>#{item.no}</TableCell>
              <TableCell>
                <Link
                  component="button"
                  onClick={onItemClick(item._id)}
                  style={{ textAlign: 'left' }}
                >
                  {item.text}
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </MaterialTable>
    </TableContainer>
  )
}

export default Table
