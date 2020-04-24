import { createMuiTheme } from '@material-ui/core'

import { HAWKES_BLUE } from 'utils/index'

export default createMuiTheme({
  palette: {
    primary: {
      main: '#01579b',
    },
    secondary: {
      main: HAWKES_BLUE,
    },
    error: {
      main: '#f57c00',
    },
  },
  typography: {
    fontSize: 14,
  },
})
