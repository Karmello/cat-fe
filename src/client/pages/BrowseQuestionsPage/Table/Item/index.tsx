import React from 'react'
import { TableCell, TableRow, Link, Typography, Avatar } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import dict from './../../dictionary'

type TProps = {
  index: number
  data: IQuestion
  onClick: (_id: string) => () => void
}

const Item = ({ index, data, onClick }: TProps) => (
  <TableRow>
    <TableCell align="center">
      <Avatar />
    </TableCell>
    <TableCell>
      <Link
        underline="none"
        onClick={onClick(data._id)}
        style={{ textAlign: 'left', cursor: 'pointer' }}
      >
        <div>
          <Typography color="textSecondary" variant="subtitle2">
            #{data.no} | {dict.table.content.getCreationDateInfo(data.timestamp)} |{' '}
            {dict.table.content.getAnsweredTimesInfo(data.answeredTimes)}
          </Typography>
        </div>
        <div>
          <Typography>
            <b>
              <i>{data.text}</i>
            </b>
          </Typography>
        </div>
      </Link>
    </TableCell>
  </TableRow>
)

export default Item
