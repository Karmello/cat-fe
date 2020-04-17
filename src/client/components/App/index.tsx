import React from 'react'
import { CssBaseline, Container, ThemeProvider, createMuiTheme } from '@material-ui/core'

import { NewQuestion } from 'client/components'
import { Env } from 'utils/index'

const { REACT_APP_ENV } = process.env

const theme = createMuiTheme({
  typography: {
    fontSize: 13,
  },
})

const App = () => {
  return (
    <div id="App" style={REACT_APP_ENV === Env.Local ? { visibility: 'hidden' } : {}}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="md">
          <NewQuestion />
        </Container>
      </ThemeProvider>
    </div>
  )
}

export default App
