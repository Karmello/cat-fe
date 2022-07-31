import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { AppEnv } from 'atw-shared/utils'
import { ModalName } from 'utils'
import { toggleModal } from 'client/store/actions'
import RootPage from 'client/components/RootPage/root-page'
import { CurrentQuestionProvider } from 'client/hooks'

import Loader from './loader'
import SnackBar from './snack-bar'
import NoAccessModal from './no-access-modal'
import QuestionModal from './QuestionModal/question-modal'

const App = () => {
  //
  const dispatch = useDispatch()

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

  if (process.env.NODE_ENV === AppEnv.Test) return null

  return (
    <div id="App">
      <CurrentQuestionProvider>
        <Loader />
        <SnackBar />
        <NoAccessModal />
        <QuestionModal />
        <RootPage />
      </CurrentQuestionProvider>
    </div>
  )
}

export default App
