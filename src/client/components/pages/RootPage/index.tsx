import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'
import { Container } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { IUser, X_AUTH_TOKEN } from 'shared/utils/index'
import { PageKey, TStore, TPage, REQUEST_DELAY } from 'utils/index'
import { getPageByPath, getPageByKey, removeLocalItem } from 'client/helpers/index'
import { switchPage, toggleLoading } from 'client/store/actions/index'
import { authenticateUserRequest } from 'client/http/index'
import { AppFooter } from 'client/components/index'

import AccountActivationMsg from './AccountActivationMsg/index'

import styles from 'client/styles.module.css'

type TProps = {
  authToken: string
  initialLoad: boolean
  setInitialLoad: (initialLoad: boolean) => void
}

type TStateProps = {
  currentPageKey: PageKey
  userData: IUser
}

const RootPage = ({
  authToken,
  initialLoad,
  setInitialLoad,
  currentPageKey,
  userData,
}: TProps & TStateProps) => {
  //
  const { pathname } = useLocation()
  const { push } = useHistory()
  const dispatch = useDispatch()

  const navigateTo = (page: TPage) => {
    if (page.path !== pathname) push(page.path)
    if (page.key !== currentPageKey) dispatch(switchPage(page.key))
  }

  const shouldNavigateHome = (targetPage: TPage) =>
    targetPage.disableInitialLoadEnter ||
    [PageKey.RootPage, PageKey.AuthPage].includes(targetPage.key)

  useEffect(() => {
    let targetPage = getPageByPath(pathname) || ({} as TPage)
    if (initialLoad) {
      if (!authToken) {
        setTimeout(() => {
          navigateTo(targetPage.allowWithoutAuth ? targetPage : getPageByKey(PageKey.AuthPage))
          dispatch(toggleLoading(false))
          setInitialLoad(false)
        }, REQUEST_DELAY * 2)
      } else {
        if (!userData) {
          authenticateUserRequest()
            .then(() => {
              if (shouldNavigateHome(targetPage)) targetPage = getPageByKey(PageKey.HomePage)
              setTimeout(() => {
                navigateTo(targetPage)
                dispatch(toggleLoading(false))
                setInitialLoad(false)
              }, REQUEST_DELAY * 2)
            })
            .catch(() => {
              removeLocalItem(X_AUTH_TOKEN)
              window.location.assign(getPageByKey(PageKey.RootPage).path)
              setInitialLoad(false)
            })
        }
      }
    } else {
      if (isEmpty(targetPage)) targetPage = getPageByKey(PageKey.HomePage)
      if (targetPage.key !== currentPageKey) navigateTo(targetPage)
    }
  })

  if (currentPageKey === PageKey.RootPage) return null

  const currentPage = getPageByKey(currentPageKey)
  if (initialLoad && currentPage.disableInitialLoadEnter) return null

  return (
    <>
      <div className={currentPage.wide ? styles.wideContainer : styles.container}>
        <Container fluid>
          <AccountActivationMsg user={userData} />
          <currentPage.component />
        </Container>
      </div>
      <AppFooter />
    </>
  )
}

export default connect<any, any, any>(
  /* istanbul ignore next */
  (store: TStore) => ({
    currentPageKey: store.app.currentPageKey,
    userData: store.remoteData.user,
  })
)(RootPage)
