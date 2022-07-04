import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { Env } from 'shared/utils/index'
import { ModalName } from 'utils/index'
import { AppSnackBar, AppLoader, NoAccessModal, QuestionModal } from 'client/components/index'
import { toggleModal } from 'client/store/actions'
import RootPage from 'client/components/pages/RootPage/RootPage'

const App = () => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)

    console.log('!!')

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
      <AppSnackBar />
      <NoAccessModal />
      <QuestionModal />
      <RootPage />
    </div>
  )
}

export default App
