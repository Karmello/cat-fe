import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Container, ThemeProvider, CssBaseline } from '@material-ui/core'
import { MuiPickersUtilsProvider } from '@material-ui/pickers'
import MomentUtils from '@date-io/moment'
import clsx from 'clsx'

import {
  AppBar,
  AppDrawer,
  AppLoader,
  AppSnackBar,
  QuestionModal,
  NoAccessModal,
} from 'client/components'

import RootPage from 'client/components/pages/RootPage/index'
import { setAppModalQuestionId, toggleNoAccessModal, storeUser } from 'client/store/actions'
import { getPageByKey, getAuthToken, removeAuthToken } from 'client/helpers'
import { Env } from 'shared/utils/index'
import { TStore, PageKey } from 'utils/index'
import useStyles from './styles'
import TProps from './TProps'

const App = ({ theme, showNoAccessModal, userData }: TProps) => {
  //
  const [initialLoad, setInitialLoad] = useState<boolean>(true)
  const [showAppDrawer, toggleAppDrawer] = useState<boolean>(true)
  const dispatch = useDispatch()
  const { push } = useHistory()
  const classes = useStyles()

  const handleAppDrawerOpen = () => toggleAppDrawer(true)
  const handleAppDrawerClose = () => toggleAppDrawer(false)
  const handleNoAccessModalClose = () => dispatch(toggleNoAccessModal(false))

  const handleLogout = () => {
    removeAuthToken()
    dispatch(storeUser(null))
    push(getPageByKey(PageKey.HomePage).path)
  }

  const authToken = getAuthToken()

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
    window.addEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
    return window.removeEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
  }, [dispatch])

  if (process.env.NODE_ENV === Env.Test) return null

  return (
    <div id="App" className={classes.root}>
      <MuiPickersUtilsProvider utils={MomentUtils}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <AppLoader />
          {!initialLoad && (
            <>
              <AppSnackBar />
              <NoAccessModal isOpen={showNoAccessModal} doClose={handleNoAccessModalClose} />
              <QuestionModal />
              <AppBar
                userData={userData}
                loggedIn={Boolean(userData)}
                showAppDrawer={showAppDrawer}
                handleAppDrawerOpen={handleAppDrawerOpen}
                handleLogout={handleLogout}
              />
              <AppDrawer
                theme={theme}
                showAppDrawer={showAppDrawer}
                handleAppDrawerClose={handleAppDrawerClose}
              />
            </>
          )}
          <main
            className={clsx(classes.content, {
              [classes.contentShift]: showAppDrawer,
            })}
          >
            <div className={classes.drawerHeader} />
            <Container>
              <RootPage
                authToken={authToken}
                initialLoad={initialLoad}
                setInitialLoad={setInitialLoad}
              />
            </Container>
          </main>
        </ThemeProvider>
      </MuiPickersUtilsProvider>
    </div>
  )
}

export default connect<any>((store: TStore) => ({
  showNoAccessModal: store.app.showNoAccessModal,
  userData: store.remoteData.user,
}))(App)
