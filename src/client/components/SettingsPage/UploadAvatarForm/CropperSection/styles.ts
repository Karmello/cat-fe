import { CSSProperties } from 'react'
import { AVATAR_SIZE } from 'client/utils'

export default {
  containerStyle: {
    position: 'relative',
    margin: '0 auto',
    width: `${AVATAR_SIZE}px`,
    height: `${AVATAR_SIZE}px`,
  } as CSSProperties,
}
