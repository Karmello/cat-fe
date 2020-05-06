import { makeStyles, Theme, createStyles } from '@material-ui/core/styles'

import { APP_DRAWER_WIDTH } from 'utils/index'

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    drawer: {
      width: APP_DRAWER_WIDTH,
      flexShrink: 0,
    },
    drawerPaper: {
      width: APP_DRAWER_WIDTH,
    },
    drawerHeader: {
      display: 'flex',
      alignItems: 'center',
      padding: theme.spacing(0, 1),
      ...theme.mixins.toolbar,
      justifyContent: 'flex-end',
    },
  })
)

export default useStyles
