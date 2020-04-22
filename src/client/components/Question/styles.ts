import { green } from '@material-ui/core/colors'
import { makeStyles, Theme } from '@material-ui/core/styles'

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    '& > *': {
      margin: theme.spacing(1),
      width: theme.spacing(60),
    },
  },
  paper: {
    margin: `${theme.spacing(1)}px auto`,
    padding: theme.spacing(2),
  },
  avatar: {
    backgroundColor: green[500],
  },
  buttonGroupRightAligned: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
}))

export default useStyles
