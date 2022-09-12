import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { RootPage } from 'client/pages'

import SnackBar from './snack-bar'
import NoAccessModal from './no-access-modal'
import DeleteQuestionModal from './delete-question-modal'
import ReportQuestionModal from './report-question-modal'
import QuestionModal from './question-modal'
import DeleteAccountModal from './delete-account-modal'

const App = () => {
  const dispatch = useDispatch()
  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL
  ).open

  useEffect(() => {
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) jssStyles.parentElement.removeChild(jssStyles)

    window.addEventListener('popstate', () => {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    })

    return window.removeEventListener('popstate', () => {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
    })
  }, [dispatch])

  return (
    <div id="App">
      <SnackBar />
      <NoAccessModal />
      <DeleteQuestionModal />
      <ReportQuestionModal />
      <DeleteAccountModal />
      {isQuestionModalOpen && <QuestionModal />}
      <RootPage />
    </div>
  )
}

export default App
