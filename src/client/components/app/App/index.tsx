import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import {
  TApp,
  TModal,
  TRemoteData,
  TStore,
  TBrowseQuestionsFormValues,
  FormName,
  ModalName,
} from 'utils/index'

import { Env, X_AUTH_TOKEN } from 'shared/utils/index'
import { toggleModal } from 'client/store/actions'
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
  modal?: TModal
  remoteData?: TRemoteData
  browseQuestionsForm?: TBrowseQuestionsFormValues
}

const App = ({ app, modal, remoteData, browseQuestionsForm }: TProps) => {
  //
  const [initialLoad, setInitialLoad] = useState<boolean>(true)
  const dispatch = useDispatch()

  /* istanbul ignore next */
  const handleNoAccessModalClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))

  const authToken = getLocalItem(X_AUTH_TOKEN)

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)

    /* istanbul ignore next */
    window.addEventListener('popstate', () =>
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    )
    /* istanbul ignore next */
    return window.removeEventListener('popstate', () =>
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    )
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
              isOpen={modal[ModalName.NoAccessModal].open}
              doClose={handleNoAccessModalClose}
              remoteData={remoteData}
            />
            <QuestionModal
              currentPageKey={app.currentPageKey}
              currentQuestionId={modal[ModalName.QuestionModal].questionId}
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
    modal: store.modal,
    remoteData: store.remoteData,
    browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
  })
)(App)
