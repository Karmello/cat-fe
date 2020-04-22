import React from 'react'
import { Switch, Route } from 'react-router-dom'
import { CssBaseline, Container, ThemeProvider, Theme } from '@material-ui/core'
import values from 'lodash/values'

import pageConfig from 'client/pages'
import { AppBar } from 'client/components'
import { Env, T_Page } from 'utils/index'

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
          <Switch>
            {values(pageConfig).map((page: T_Page, i) => (
              <Route key={i} path={page.path} render={() => <page.Component />} />
            ))}
          </Switch>
        </Container>
      </ThemeProvider>
    </div>
  )
}

export default App
