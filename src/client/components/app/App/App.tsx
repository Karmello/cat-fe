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
import { AppSnackBar, AppLoader, NoAccessModal, QuestionModal } from 'client/components/index'
import { toggleModal } from 'client/store/actions'
import { getLocalItem } from 'client/helpers/index'
import RootPage from 'client/components/pages/RootPage/RootPage'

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

  const handleNoAccessModalClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))

  const authToken = getLocalItem(X_AUTH_TOKEN)

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
    window.addEventListener('popstate', () =>
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    )
    return window.removeEventListener('popstate', () =>
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    )
  }, [dispatch])

  if (process.env.NODE_ENV === Env.Test) return null

  return (
    <div id="App">
      <AppLoader />
      {!initialLoad && (
        <>
          <AppSnackBar />
          <NoAccessModal
            isOpen={modal[ModalName.NoAccessModal].open}
            doClose={handleNoAccessModalClose}
            remoteData={remoteData}
          />
          <QuestionModal
            currentPageKey={app.currentPageKey}
            modal={modal}
            remoteData={remoteData}
            browseQuestionsForm={browseQuestionsForm}
          />
        </>
      )}
      <RootPage authToken={authToken} initialLoad={initialLoad} setInitialLoad={setInitialLoad} />
    </div>
  )
}

export default connect<any>((store: TStore) => ({
  app: store.app,
  modal: store.modal,
  remoteData: store.remoteData,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(App)
