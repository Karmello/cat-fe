import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import { AppBar, AppLoader, AppSnackBar, QuestionModal, NoAccessModal } from 'client/components'
import RootPage from 'client/components/pages/RootPage/index'
import { setAppModalQuestionId, toggleNoAccessModal } from 'client/store/actions'
import { getAuthToken } from 'client/helpers'
import { Env } from 'shared/utils/index'
import { TStore } from 'utils/index'
import TProps from './TProps'

const App = ({ showNoAccessModal }: TProps) => {
  //
  const [initialLoad, setInitialLoad] = useState<boolean>(true)
  const dispatch = useDispatch()

  const handleNoAccessModalClose = () => dispatch(toggleNoAccessModal(false))

  const authToken = getAuthToken()

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)
    window.addEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
    return window.removeEventListener('popstate', () => dispatch(setAppModalQuestionId(null)))
  }, [dispatch])

  if (process.env.NODE_ENV === Env.Test) return null

  return (
    <div id="App">
      <AppLoader />
      {!initialLoad && (
        <>
          <AppSnackBar />
          <NoAccessModal isOpen={showNoAccessModal} doClose={handleNoAccessModalClose} />
          <QuestionModal />
          <AppBar />
        </>
      )}
      <RootPage authToken={authToken} initialLoad={initialLoad} setInitialLoad={setInitialLoad} />
    </div>
  )
}

export default connect<any>((store: TStore) => ({
  showNoAccessModal: store.app.showNoAccessModal,
}))(App)
