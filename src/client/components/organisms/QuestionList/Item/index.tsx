import React from 'react'
import { TableCell, TableRow, Link, Typography } from '@material-ui/core'

import { ImageLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers/index'
import { LIGHT_GRAY } from 'utils/index'
import dict from './../dictionary'

type TProps = {
  index: number
  selected: boolean
  data: any
  onClick: (index: number, _id: string) => void
}

const Item = ({ index, selected, data, onClick }: TProps) => {
  //
  const _onClick = () => onClick(index, data._id)

  return (
    <TableRow
      selected={selected}
      hover={true}
      style={{ backgroundColor: selected ? LIGHT_GRAY : null }}
    >
      <TableCell padding="none" style={{ width: '40px' }}>
        <div style={{ padding: '0 15px 0 15px' }}>
          <ImageLoader
            size="S"
            src={getUserAvatarUrl(data.userId)}
            onClick={() => console.log('!!!')}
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
