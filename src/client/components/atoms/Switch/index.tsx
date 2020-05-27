import { Switch } from '@material-ui/core'
import { withStyles } from '@material-ui/core/styles'

import { HAWKES_BLUE, BLACK } from 'utils/index'

export default withStyles({
  switchBase: {
    color: HAWKES_BLUE,
    backgroundColor: 'transparent',
    '&$checked': {
      color: HAWKES_BLUE,
    },
    '&$checked + $track': {
      backgroundColor: BLACK,
    },
  },
  checked: {},
  track: {},
})(Switch)
