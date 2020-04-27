import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import clsx from 'clsx'

import { Container, ThemeProvider, CssBaseline } from '@material-ui/core'
import { Theme } from '@material-ui/core/styles'

import { AppBar, AppDrawer, AppModal, AppLoader } from 'client/components'
import { getPageComponentByPath, getPageKeyByPath } from 'client/helpers'
import { switchPage } from 'client/store/actions'
import useStyles from './styles'

type TProps = {
  theme: Theme
}

const App = ({ theme }: TProps) => {
  //
  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
  }, [])

  const [showAppDrawer, toggleAppDrawer] = useState(true)
  const { pathname } = useLocation()
  const classes = useStyles()
  const dispatch = useDispatch()

  const handleAppDrawerOpen = () => toggleAppDrawer(true)
  const handleAppDrawerClose = () => toggleAppDrawer(false)

  const Page = getPageComponentByPath(pathname)
  dispatch(switchPage(getPageKeyByPath(pathname)))

  return (
    <div id="App" className={classes.root}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppLoader />
        <AppModal />
        <AppBar showAppDrawer={showAppDrawer} handleAppDrawerOpen={handleAppDrawerOpen} />
        <AppDrawer
          theme={theme}
          showAppDrawer={showAppDrawer}
          handleAppDrawerClose={handleAppDrawerClose}
        />
        <main
          className={clsx(classes.content, {
            [classes.contentShift]: showAppDrawer,
          })}
        >
          <div className={classes.drawerHeader} />
          <Container>
            <Page />
          </Container>
        </main>
      </ThemeProvider>
    </div>
  )
}

export default App
