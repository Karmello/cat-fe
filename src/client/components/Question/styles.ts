import { makeStyles, Theme } from '@material-ui/core/styles'
import { LIGHT_GREEN } from 'utils/index'

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    '& > *': {
      margin: theme.spacing(1),
      width: theme.spacing(75),
    },
  },
  avatar: {
    backgroundColor: LIGHT_GREEN,
  },
}))

export default useStyles
