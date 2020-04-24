import { red } from '@material-ui/core/colors'
import { makeStyles, Theme } from '@material-ui/core/styles'

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    '& > *': {
      margin: theme.spacing(1),
      width: theme.spacing(100),
    },
  },
  paper: {
    margin: `${theme.spacing(1)}px auto`,
    padding: theme.spacing(2),
  },
  avatar: {
    backgroundColor: red[700],
  },
  buttonGroupRightAlign: {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-end',
  },
}))

export default useStyles
