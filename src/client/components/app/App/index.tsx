import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import clsx from 'clsx'

import { Container, ThemeProvider, CssBaseline } from '@material-ui/core'
import { Theme } from '@material-ui/core/styles'

import { IUser } from 'shared/utils/index'
import { AppBar, AppDrawer, AppLoader, QuestionModal, NoAccessModal } from 'client/components'
import { switchPage, setAppModalQuestionId, toggleNoAccessModal } from 'client/store/actions'
import { getPageConfigByKey, getPageConfigByPath } from 'client/helpers'
import { TStore, PageKey } from 'utils/index'
import useStyles from './styles'

type TProps = {
  theme: Theme
  showNoAccessModal?: boolean
  error?: boolean
  userData?: IUser
}

const App = ({ theme, showNoAccessModal, error, userData }: TProps) => {
  //
  const [showAppDrawer, toggleAppDrawer] = useState(true)
  const { pathname } = useLocation()
  const classes = useStyles()
  const dispatch = useDispatch()

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
    window.addEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
    return window.removeEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
  }, [dispatch])

  const handleAppDrawerOpen = () => toggleAppDrawer(true)
  const handleAppDrawerClose = () => toggleAppDrawer(false)
  const handleNoAccessModalClose = () => dispatch(toggleNoAccessModal(false))

  const pageConfig = error ? getPageConfigByKey(PageKey.ErrorPage) : getPageConfigByPath(pathname)
  if (!pageConfig) {
    window.location.assign(getPageConfigByKey(PageKey.RootPage).path)
    return null
  }
  const Page = pageConfig.component
  dispatch(switchPage(pageConfig.key))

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
        />
        <AppDrawer
          theme={theme}
          showAppDrawer={showAppDrawer}
          handleAppDrawerClose={handleAppDrawerClose}
          error={error}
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
  error: store.app.error,
  userData: store.remoteData.user,
}))(App)
