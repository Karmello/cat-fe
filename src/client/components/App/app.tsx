import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

import { AppMsgCode, Filter } from 'atw-shared/utils'
import { ModalName, State } from 'client/utils'
import { RootPage } from 'client/pages'
import { toggleModal } from 'client/store/actions'
import { useAppContext } from 'client/hooks'

import {
  displaySnackBar,
  setLoggedOut,
  closeAllModals,
  getLocalAuthUser,
  removeLocalAuthUser,
} from 'client/services'

import NoAccessModal from './NoAccessModal/no-access-modal'
import DeleteQuestionModal from './DeleteQuestionModal/delete-question-modal'
import TerminateQuestionModal from './TerminateQuestionModal/terminate-question-modal'
import ReportQuestionModal from './ReportQuestionModal/report-question-modal'
import QuestionModal from './QuestionModal/question-modal'
import DeleteAccountModal from './DeleteAccountModal/delete-account-modal'

const App = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { setAuthUser, setSettingsPageState, setBrowseQuestionsPageState } =
    useAppContext()

  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL
  ).open

  useEffect(() => {
    window.addEventListener('popstate', () => {
      closeAllModals(dispatch)
    })
    return window.removeEventListener('popstate', () => {
      closeAllModals(dispatch)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSettled = (data, err) => {
    const token = getLocalAuthUser?.().token

    if (
      (token && err?.msg?.code === AppMsgCode.AuthenticationFailed) ||
      (!token && err?.msg?.code === AppMsgCode.IllegalAction)
    ) {
      removeLocalAuthUser()
      setSettingsPageState({ tabNo: 1 })
      setBrowseQuestionsPageState(state => ({
        ...state,
        tabKey: Filter.All,
        user: null,
        categories: [],
        search: '',
        pageNo: 1,
      }))
      setAuthUser(null)
      setLoggedOut(dispatch)
      navigate('/auth')
      displaySnackBar(err.msg)
    }
  }

  const queryClient = useMemo(() => {
    return new QueryClient({
      defaultOptions: {
        queries: {
          refetchOnWindowFocus: false,
          retry: false,
          onSettled,
        },
        mutations: {
          retry: false,
          onSettled,
        },
      },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <div id="App">
        <div
          onClick={() => {
            dispatch(toggleModal(ModalName.QuestionModal, false, null))
          }}
        >
          <ToastContainer
            theme="colored"
            position="bottom-right"
            autoClose={3000}
            hideProgressBar
            closeButton={false}
            closeOnClick={false}
          />
        </div>
        <NoAccessModal />
        <DeleteQuestionModal />
        <TerminateQuestionModal />
        <ReportQuestionModal />
        <DeleteAccountModal />
        {isQuestionModalOpen && <QuestionModal />}
        <RootPage />
      </div>
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}

export default App
