import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Container, ThemeProvider, CssBaseline } from '@material-ui/core'
import clsx from 'clsx'

import { setAppModalQuestionId, toggleNoAccessModal, storeUser } from 'client/store/actions'
import { useLocalStorage } from 'client/helpers'
import { AppBar, AppDrawer, AppLoader, QuestionModal, NoAccessModal } from 'client/components'
import { TStore } from 'utils/index'
import useStyles from './styles'
import TProps from './TProps'
import RootPage from 'client/components/pages/RootPage/index'

const App = ({ theme, showNoAccessModal, userData }: TProps) => {
  //
  const [authToken, setAuthToken] = useLocalStorage('authToken')
  const [showAppDrawer, toggleAppDrawer] = useState(true)
  const dispatch = useDispatch()
  const classes = useStyles()

  const handleAppDrawerOpen = () => toggleAppDrawer(true)
  const handleAppDrawerClose = () => toggleAppDrawer(false)
  const handleNoAccessModalClose = () => dispatch(toggleNoAccessModal(false))

  const handleLogout = () => {
    dispatch(storeUser(null))
    setAuthToken(null)
  }

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
    window.addEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
    return window.removeEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
  }, [dispatch])

  if (authToken && !userData) {
    return (
      <div id="App">
        <RootPage />
      </div>
    )
  }

  return (
    <div id="App" className={classes.root}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppLoader />
        <NoAccessModal isOpen={showNoAccessModal} doClose={handleNoAccessModalClose} />
        <QuestionModal />
        <AppBar
          loggedIn={authToken && userData}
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
            <RootPage />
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
