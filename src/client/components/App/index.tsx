import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import clsx from 'clsx'

import {
  Container,
  ThemeProvider,
  CssBaseline,
  Backdrop,
  CircularProgress,
} from '@material-ui/core'

import { Theme } from '@material-ui/core/styles'

import { AppBar, AppDrawer } from 'client/components'
import { getPageComponentByPath, getPageKeyByPath } from 'client/helpers'
import { switchPage, toggleLoading } from 'client/store/actions'
import { TStore, BACKDROP_TRANSITION_DURATION } from 'utils/index'
import useStyles from './styles'

type TProps = {
  theme: Theme
  isLoading: boolean
}

const App = ({ theme, isLoading }: TProps) => {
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
  const handleLoadingOff = () => dispatch(toggleLoading(false))

  const Page = getPageComponentByPath(pathname)
  dispatch(switchPage(getPageKeyByPath(pathname)))

  return (
    <div id="App" className={classes.root}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Backdrop
          className={classes.backdrop}
          open={isLoading}
          onClick={handleLoadingOff}
          transitionDuration={BACKDROP_TRANSITION_DURATION}
          invisible
        >
          <CircularProgress color="inherit" />
        </Backdrop>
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

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
}))(App)
