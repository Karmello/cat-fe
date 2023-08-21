import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

import { AppMsgCode, Filter } from 'atw-shared/utils'
import { RootPage } from 'client/pages'
import {
  useAppContext,
  useModalDialogContext,
  QuestionContextProvider,
} from 'client/hooks'
import { displaySnackBar, getLocalAuthUser, removeLocalAuthUser } from 'client/services'

import NoAccessModal from './NoAccessModal/no-access-modal'
import DeleteQuestionModal from './DeleteQuestionModal/delete-question-modal'
import TerminateQuestionModal from './TerminateQuestionModal/terminate-question-modal'
import ReportQuestionModal from './ReportQuestionModal/report-question-modal'
import QuestionModal from './QuestionModal/question-modal'
import DeleteAccountModal from './DeleteAccountModal/delete-account-modal'

const App = () => {
  const navigate = useNavigate()

  const { setAuthUser, setSettingsPageState, setBrowseQuestionsPageState } =
    useAppContext()

  const {
    closeAllModals,
    showQuestionModal,
    toggleQuestionModal,
    setActiveQuestionId,
    setActiveQuestionNo,
  } = useModalDialogContext()

  useEffect(() => {
    window.addEventListener('popstate', () => {
      closeAllModals()
    })
    return window.removeEventListener('popstate', () => {
      closeAllModals()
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
      closeAllModals()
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
            toggleQuestionModal(false)
            setActiveQuestionId(null)
            setActiveQuestionNo(undefined)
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
        <QuestionContextProvider>
          <NoAccessModal />
          <DeleteQuestionModal />
          <TerminateQuestionModal />
          <ReportQuestionModal />
          <DeleteAccountModal />
          {showQuestionModal && <QuestionModal />}
          <RootPage />
        </QuestionContextProvider>
      </div>
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}

export default App
