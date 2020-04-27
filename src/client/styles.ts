import { makeStyles, Theme } from '@material-ui/core/styles'

const useStyles = makeStyles((theme: Theme) => ({
  rightAligned: {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  centered: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  },
}))

export default useStyles
