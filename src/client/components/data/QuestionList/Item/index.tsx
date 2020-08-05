import React from 'react'
import { useHistory } from 'react-router-dom'
import { TableCell, TableRow, Link, Typography } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import { getPageByKey } from 'client/helpers/index'
import { UserAvatar } from 'client/components/index'
import { LIGHT_GRAY, PageKey } from 'utils/index'
import dict from './../dictionary'

type TProps = {
  index: number
  selected: boolean
  data: IQuestion
  loggedIn: boolean
  onClick: (index: number, _id: string) => void
}

const Item = ({ index, selected, data, loggedIn, onClick }: TProps) => {
  //
  const { push } = useHistory()

  const _onClick = () => onClick(index, data._id)
  const onAvatarClick = () => push(`${getPageByKey(PageKey.ProfilePage).path}?_id=${data.userId}`)

  return (
    <TableRow
      selected={selected}
      hover={true}
      style={{ backgroundColor: selected ? LIGHT_GRAY : null }}
    >
      <TableCell padding="none" style={{ width: '40px' }}>
        <div style={{ padding: '0 15px 0 15px' }}>
          <UserAvatar
            customUserId={data.userId}
            size="S"
            onClick={loggedIn ? onAvatarClick : undefined}
          />
        </div>
      </TableCell>
      <TableCell padding="none">
        <Link underline="none" onClick={_onClick} style={{ textAlign: 'left', cursor: 'pointer' }}>
          <div style={{ padding: '15px 15px 15px 0' }}>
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
          </div>
        </Link>
      </TableCell>
    </TableRow>
  )
}

export default Item
