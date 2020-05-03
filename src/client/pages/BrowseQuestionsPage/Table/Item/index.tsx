import React from 'react'
import { TableCell, TableRow, Link, Typography } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import dict from './../../dictionary'

type TProps = {
  index: number
  data: IQuestion
  onClick: (_id: string) => () => void
}

const Item = ({ index, data, onClick }: TProps) => (
  <TableRow>
    <TableCell>{index + 1}</TableCell>
    <TableCell>
      <Link component="button" onClick={onClick(data._id)} style={{ textAlign: 'left' }}>
        <b>{data.text}</b>
      </Link>
      <div>
        <Typography variant="caption">#{data.no}</Typography>
      </div>
      <div>
        <Typography variant="caption">
          {dict.table.content.getCreationDateInfo(data.timestamp)}
        </Typography>
      </div>
      <div>
        <Typography variant="caption">
          {dict.table.content.getNumOfVotesInfo(data.meta.totalVotes)}
        </Typography>
      </div>
    </TableCell>
  </TableRow>
)

export default Item
