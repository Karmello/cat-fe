import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'
import clsx from 'clsx'

import { Container, ThemeProvider, CssBaseline } from '@material-ui/core'

import {
  switchPage,
  setAppModalQuestionId,
  toggleNoAccessModal,
  storeUser,
} from 'client/store/actions'

import { useLocalStorage } from 'client/helpers'
import { AppBar, AppDrawer, AppLoader, QuestionModal, NoAccessModal } from 'client/components'
import { TStore } from 'utils/index'
import useStyles from './styles'
import { determinePage, removeJssStyles } from './helpers'
import TProps from './TProps'

const App = ({ theme, showNoAccessModal, userData }: TProps) => {
  //
  const [authToken, setAuthToken] = useLocalStorage('authToken')
  const [showAppDrawer, toggleAppDrawer] = useState(true)
  const { push } = useHistory()
  const { pathname } = useLocation()
  const classes = useStyles()
  const dispatch = useDispatch()

  const handleAppDrawerOpen = () => toggleAppDrawer(true)
  const handleAppDrawerClose = () => toggleAppDrawer(false)
  const handleNoAccessModalClose = () => dispatch(toggleNoAccessModal(false))

  const handleLogout = () => {
    setAuthToken(null)
    dispatch(storeUser(null))
  }

  useEffect(() => {
    removeJssStyles()
    window.addEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
    return window.removeEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
  }, [dispatch])

  const page = determinePage(authToken, pathname, push)
  const Page = page.component
  dispatch(switchPage(page.key))

  return (
    <div id="App" className={classes.root}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppLoader />
        <NoAccessModal isOpen={showNoAccessModal} doClose={handleNoAccessModalClose} />
        <QuestionModal />
        <AppBar
          userData={userData}
          showAppDrawer={showAppDrawer}
          handleAppDrawerOpen={handleAppDrawerOpen}
          handleLogout={handleLogout}
        />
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

export default connect<any>((store: TStore) => ({
  showNoAccessModal: store.app.showNoAccessModal,
  userData: store.remoteData.user,
}))(App)
