import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import { Env, X_AUTH_TOKEN } from 'shared/utils/index'
import { ModalName } from 'utils/index'
import { AppSnackBar, AppLoader, NoAccessModal, QuestionModal } from 'client/components/index'
import { toggleModal } from 'client/store/actions'
import { getLocalItem } from 'client/helpers/index'
import RootPage from 'client/components/pages/RootPage/RootPage'

const App = () => {
  //
  const [initialLoad, setInitialLoad] = useState<boolean>(true)
  const dispatch = useDispatch()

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
          <NoAccessModal />
          <QuestionModal />
        </>
      )}
      <RootPage authToken={authToken} initialLoad={initialLoad} setInitialLoad={setInitialLoad} />
    </div>
  )
}

export default App
