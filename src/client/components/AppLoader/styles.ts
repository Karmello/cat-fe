import { makeStyles, Theme, createStyles } from '@material-ui/core/styles'
import { BLACK } from 'utils/index'

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    root: {
      zIndex: theme.zIndex.drawer + 1,
      color: BLACK,
    },
  })
)

export default useStyles
