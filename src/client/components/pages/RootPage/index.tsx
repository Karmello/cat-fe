import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'
import { Container } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { getPageByPath, getPageByKey, removeAuthToken } from 'client/helpers/index'
import { switchPage, toggleLoading } from 'client/store/actions/index'
import { authenticateUserRequest } from 'client/http/index'
import { AppFooter } from 'client/components/index'
import { PageKey, TStore, TPage, REQUEST_DELAY } from 'utils/index'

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

  useEffect(() => {
    if (initialLoad) {
      if (!authToken) {
        setTimeout(() => {
          navigateTo(getPageByKey(PageKey.AuthPage))
          dispatch(toggleLoading(false))
        }, REQUEST_DELAY)
      } else {
        if (!userData) {
          authenticateUserRequest()
            .then(() => {
              dispatch(toggleLoading(false))
              let page = getPageByPath(pathname)
              if (
                !page ||
                page.disableInitialLoadEnter ||
                [PageKey.RootPage, PageKey.AuthPage].includes(page.key)
              ) {
                page = getPageByKey(PageKey.HomePage)
              } else {
                page = getPageByPath(pathname)
              }
              navigateTo(page)
            })
            .catch(() => {
              removeAuthToken()
              window.location.assign(getPageByKey(PageKey.RootPage).path)
            })
        }
      }
    } else {
      let page = getPageByPath(pathname)
      if (!page) page = getPageByKey(PageKey.HomePage)
      if (page.key !== currentPageKey) navigateTo(page)
    }
  })

  if (currentPageKey === PageKey.RootPage) return null

  const page = getPageByKey(currentPageKey)
  if (initialLoad && page.disableInitialLoadEnter) return null

  setTimeout(() => setInitialLoad(false))

  return (
    <>
      <div style={{ minHeight: '70em', paddingTop: '7em', paddingBottom: '7em' }}>
        <Container text>
          <page.component />
        </Container>
      </div>
      <AppFooter />
    </>
  )
}

export default connect<any, any, any>((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  userData: store.remoteData.user,
}))(RootPage)
