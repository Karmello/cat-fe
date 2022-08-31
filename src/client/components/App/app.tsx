import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { AppEnv } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { RootPage } from 'client/pages'
import { CurrentQuestionProvider, BrowseQuestionsProvider } from 'client/hooks'

import SnackBar from './snack-bar'
import NoAccessModal from './no-access-modal'
import DeleteQuestionModal from './delete-question-modal'
import ReportQuestionModal from './report-question-modal'
import QuestionModal from './question-modal'
import DeleteAccountModal from './delete-account-modal'

const App = () => {
  if (process.env.NODE_ENV === AppEnv.Test) return null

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
  }, [])

  return (
    <div id="App">
      <BrowseQuestionsProvider>
        <CurrentQuestionProvider>
          <SnackBar />
          <NoAccessModal />
          <QuestionModal />
          <DeleteQuestionModal />
          <ReportQuestionModal />
          <DeleteAccountModal />
          <RootPage />
        </CurrentQuestionProvider>
      </BrowseQuestionsProvider>
    </div>
  )
}

export default App
