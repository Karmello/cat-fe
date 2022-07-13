import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { AppEnv } from 'shared/utils/index'
import { ModalName } from 'utils/index'
import { toggleModal } from 'client/store/actions'
import RootPage from 'client/components/RootPage'

import Loader from './loader'
import SnackBar from './snack-bar'
import NoAccessModal from './no-access-modal'
import QuestionModal from './question-modal'

const App = () => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)

    window.addEventListener('popstate', () => dispatch(toggleModal(ModalName.QuestionModal, false, null)))
    return window.removeEventListener('popstate', () => dispatch(toggleModal(ModalName.QuestionModal, false, null)))
  }, [dispatch])

  if (process.env.NODE_ENV === AppEnv.Test) return null

  return (
    <div id="App">
      <Loader />
      <SnackBar />
      <NoAccessModal />
      <QuestionModal />
      <RootPage />
    </div>
  )
}

export default App
