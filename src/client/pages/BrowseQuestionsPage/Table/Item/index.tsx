import React from 'react'
import { TableCell, TableRow, Link, Typography } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import { QuestionAvatar } from 'client/components'
import dict from './../../dictionary'

type TProps = {
  index: number
  data: IQuestion
  onClick: (_id: string) => () => void
}

const Item = ({ index, data, onClick }: TProps) => (
  <TableRow>
    <TableCell>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <QuestionAvatar no={index + 1} />
      </div>
    </TableCell>
    <TableCell>
      <Link
        underline="none"
        onClick={onClick(data._id)}
        style={{ textAlign: 'left', cursor: 'pointer' }}
      >
        <div>
          <Typography>
            <b>
              <i>{data.text}</i>
            </b>
          </Typography>
        </div>
        <div>
          <Typography color="textSecondary" variant="subtitle2">
            #{data.no}
          </Typography>
        </div>
        <div>
          <Typography color="textSecondary" variant="subtitle2">
            {dict.table.content.getCreationDateInfo(data.timestamp)}
          </Typography>
        </div>
        <div>
          <Typography color="textSecondary" variant="subtitle2">
            {dict.table.content.getAnsweredTimesInfo(data.answeredTimes)}
          </Typography>
        </div>
      </Link>
    </TableCell>
  </TableRow>
)

export default Item
