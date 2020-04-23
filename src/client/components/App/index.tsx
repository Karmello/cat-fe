import React from 'react'
import { Switch, Route } from 'react-router-dom'
import values from 'lodash/values'
import clsx from 'clsx'

import { Container, ThemeProvider, CssBaseline } from '@material-ui/core'
import { Theme } from '@material-ui/core/styles'

import { AppBar, AppDrawer } from 'client/components'
import pageConfig from 'client/pages'
import { T_Page } from 'utils/index'
import useStyles from './styles'

type T_Props = {
  theme: Theme
}

const App = ({ theme }: T_Props) => {
  //
  React.useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
  }, [])

  const classes = useStyles()
  const [open, setOpen] = React.useState(true)

  const handleDrawerOpen = () => {
    setOpen(true)
  }

  const handleDrawerClose = () => {
    setOpen(false)
  }

  return (
    <div id="App" className={classes.root}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppBar open={open} handleDrawerOpen={handleDrawerOpen} />
        <AppDrawer theme={theme} open={open} handleDrawerClose={handleDrawerClose} />
        <main
          className={clsx(classes.content, {
            [classes.contentShift]: open,
          })}
        >
          <div className={classes.drawerHeader} />
          <Container>
            <Switch>
              {values(pageConfig).map((page: T_Page, i) => (
                <Route key={i} path={page.path} render={() => <page.Component />} />
              ))}
            </Switch>
          </Container>
        </main>
      </ThemeProvider>
    </div>
  )
}

export default App
