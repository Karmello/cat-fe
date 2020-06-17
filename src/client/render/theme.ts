import { createMuiTheme } from '@material-ui/core'

import { BAHAMA_BLUE, HAWKES_BLUE, RED } from 'utils/index'

export default createMuiTheme({
  palette: {
    primary: {
      main: BAHAMA_BLUE,
    },
    secondary: {
      main: HAWKES_BLUE,
    },
    error: {
      main: RED,
    },
  },
  typography: {
    fontSize: 13,
  },
})
