import { makeStyles } from '@material-ui/core/styles'

const indicatorStyle: any = {
  position: 'relative',
  right: '-3px',
  top: '-10px',
  width: '48px',
  height: '48px',
}

export default makeStyles(() => ({
  popupIndicator: indicatorStyle,
  clearIndicator: indicatorStyle,
}))
