import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'
import { Container, Message } from 'semantic-ui-react'

import { IUser, X_AUTH_TOKEN } from 'shared/utils/index'
import { PageKey, TStore, TPage, REQUEST_DELAY, BROWSE_PAGE_CONFIG } from 'utils/index'
import { getPageByPath, getPageByKey, removeLocalItem, setLocalItem } from 'client/helpers/index'
import { switchPage, toggleLoading } from 'client/store/actions/index'
import { authenticateUserRequest } from 'client/http/index'
import { AppFooter } from 'client/components/index'
import browseQuestionFormInitialValues from 'client/components/forms/BrowseQuestionsForm/initialValues'
import dict from 'client/components/dictionary'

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

  const navigateTo = (_page: TPage) => {
    if (_page.path !== pathname) push(_page.path)
    if (_page.key !== currentPageKey) dispatch(switchPage(_page.key))
  }

  useEffect(() => {
    if (initialLoad) {
      if (!authToken) {
        setTimeout(() => {
          navigateTo(getPageByKey(PageKey.AuthPage))
          dispatch(toggleLoading(false))
        }, REQUEST_DELAY * 2)
      } else {
        if (!userData) {
          authenticateUserRequest()
            .then(() => {
              let _page = getPageByPath(pathname)
              if (
                !_page ||
                _page.disableInitialLoadEnter ||
                [PageKey.RootPage, PageKey.AuthPage].includes(_page.key)
              ) {
                _page = getPageByKey(PageKey.HomePage)
              } else {
                _page = getPageByPath(pathname)
              }
              setTimeout(() => {
                navigateTo(_page)
                dispatch(toggleLoading(false))
              }, REQUEST_DELAY * 2)
            })
            .catch(() => {
              removeLocalItem(X_AUTH_TOKEN)
              setLocalItem(BROWSE_PAGE_CONFIG, JSON.stringify(browseQuestionFormInitialValues))
              window.location.assign(getPageByKey(PageKey.RootPage).path)
            })
        }
      }
    } else {
      let _page = getPageByPath(pathname)
      if (!_page) _page = getPageByKey(PageKey.HomePage)
      if (_page.key !== currentPageKey) navigateTo(_page)
    }
  })

  if (currentPageKey === PageKey.RootPage) return null

  const page = getPageByKey(currentPageKey)
  if (initialLoad && page.disableInitialLoadEnter) return null

  setInitialLoad(false)

  return (
    <>
      <div style={{ minHeight: '70em', paddingTop: '3em', paddingBottom: '8em' }}>
        <Container text>
          {userData && !userData.active && (
            <Message error icon="mail" size="tiny" content={dict.accountActivationInfo} />
          )}
          <page.component />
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
