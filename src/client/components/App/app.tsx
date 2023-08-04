import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

import { AppMsgCode } from 'atw-shared/utils'
import { DEFAULT_THEME, State } from 'client/utils'
import { RootPage } from 'client/pages'
import { usePage } from 'client/hooks'

import {
  initSocket,
  displaySnackBar,
  setLoggedOut,
  closeAllModals,
  getLocalLastUserConfig,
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
  const { navigateTo } = usePage()

  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL
  ).open

  useEffect(() => {
    initSocket(dispatch, navigateTo)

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
      setLoggedOut(dispatch)
      navigateTo({ path: '/auth' })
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
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          theme={getLocalLastUserConfig().theme || DEFAULT_THEME}
          closeOnClick
          hideProgressBar
          closeButton={false}
        />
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
