import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import clsx from 'clsx'

import { Container, ThemeProvider, CssBaseline } from '@material-ui/core'
import { Theme } from '@material-ui/core/styles'

import {
  switchPage,
  setAppModalQuestionId,
  toggleNoAccessModal,
  storeUser,
} from 'client/store/actions'

import { useLocalStorage } from 'client/helpers'
import { IUser } from 'shared/utils/index'
import { AppBar, AppDrawer, AppLoader, QuestionModal, NoAccessModal } from 'client/components'
import { TStore } from 'utils/index'
import useStyles from './styles'
import { getPageConfig } from './helpers'

type TProps = {
  theme: Theme
  showNoAccessModal?: boolean
  userData?: IUser
}

const App = ({ theme, showNoAccessModal, userData }: TProps) => {
  //
  const [showAppDrawer, toggleAppDrawer] = useState(true)
  const { pathname } = useLocation()
  const classes = useStyles()
  const dispatch = useDispatch()
  const [authToken, setAuthToken] = useLocalStorage('authToken')

  console.log(authToken)

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
    window.addEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
    return window.removeEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
  }, [dispatch])

  const handleAppDrawerOpen = () => toggleAppDrawer(true)
  const handleAppDrawerClose = () => toggleAppDrawer(false)
  const handleNoAccessModalClose = () => dispatch(toggleNoAccessModal(false))
  const handleLogout = () => dispatch(storeUser(null))

  const pageConfig = getPageConfig(pathname)
  let Page

  if (pageConfig) {
    Page = pageConfig.component
    dispatch(switchPage(pageConfig.key))
  } else {
    return null
  }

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
