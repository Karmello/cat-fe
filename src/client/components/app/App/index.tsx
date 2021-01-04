import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import { Env, X_AUTH_TOKEN } from 'shared/utils/index'
import { TApp, TRemoteData, TStore, TBrowseQuestionsFormValues, FormName } from 'utils/index'
import { setCurrentQuestionId, toggleNoAccessModal } from 'client/store/actions'
import { getLocalItem } from 'client/helpers/index'
import RootPage from 'client/components/pages/RootPage/index'

import {
  AppSnackBar,
  AppBar,
  AppLoader,
  NoAccessModal,
  QuestionModal,
} from 'client/components/index'

type TProps = {
  app?: TApp
  remoteData?: TRemoteData
  browseQuestionsForm?: TBrowseQuestionsFormValues
}

const App = ({ app, remoteData, browseQuestionsForm }: TProps) => {
  //
  const [initialLoad, setInitialLoad] = useState<boolean>(true)
  const dispatch = useDispatch()

  /* istanbul ignore next */
  const handleNoAccessModalClose = () => dispatch(toggleNoAccessModal(false))

  const authToken = getLocalItem(X_AUTH_TOKEN)

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)

    /* istanbul ignore next */
    window.addEventListener('popstate', () => dispatch(setCurrentQuestionId(null)))
    /* istanbul ignore next */
    return window.removeEventListener('popstate', () => dispatch(setCurrentQuestionId(null)))
  }, [dispatch])

  if (process.env.NODE_ENV === Env.Test) return null

  return (
    <div id="App">
      <AppLoader />
      {
        /* istanbul ignore next */
        !initialLoad && (
          <>
            <AppSnackBar />
            <AppBar />
            <NoAccessModal
              isOpen={app.showNoAccessModal}
              doClose={handleNoAccessModalClose}
              remoteData={remoteData}
            />
            <QuestionModal
              currentPageKey={app.currentPageKey}
              currentQuestionId={app.currentQuestionId}
              remoteData={remoteData}
              browseQuestionsForm={browseQuestionsForm}
            />
          </>
        )
      }
      <RootPage authToken={authToken} initialLoad={initialLoad} setInitialLoad={setInitialLoad} />
    </div>
  )
}

export default connect<any>(
  /* istanbul ignore next */
  (store: TStore) => ({
    app: store.app,
    remoteData: store.remoteData,
    browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
  })
)(App)
