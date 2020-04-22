import React from 'react'
import { CssBaseline, Container, ThemeProvider, Theme, Grid } from '@material-ui/core'

import { AppBar, Question } from 'client/components'
import { Env } from 'utils/index'

const { REACT_APP_ENV } = process.env

type T_Props = {
  theme: Theme
}

const App = ({ theme }: T_Props) => {
  //
  React.useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
  }, [])

  return (
    <div id="App" style={REACT_APP_ENV === Env.Local ? { visibility: 'hidden' } : {}}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppBar />
        <Container>
          <Grid container direction="row" justify="center">
            <Grid item>
              <Question create />
            </Grid>
            <Grid>
              <Question />
            </Grid>
          </Grid>
        </Container>
      </ThemeProvider>
    </div>
  )
}

export default App
