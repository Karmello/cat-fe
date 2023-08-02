import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Theme, ToastContainer } from 'react-toastify'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

import { X_AUTH_TOKEN, AppMsgCode, Lang } from 'atw-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME, State } from 'client/utils'
import { setupSocket } from 'client/setup/socket'
import { RootPage } from 'client/pages'
import { useSnackBar, useLocalStorage, useStoreData } from 'client/hooks'

import NoAccessModal from './NoAccessModal/no-access-modal'
import DeleteQuestionModal from './DeleteQuestionModal/delete-question-modal'
import TerminateQuestionModal from './TerminateQuestionModal/terminate-question-modal'
import ReportQuestionModal from './ReportQuestionModal/report-question-modal'
import QuestionModal from './QuestionModal/question-modal'
import DeleteAccountModal from './DeleteAccountModal/delete-account-modal'

const App = () => {
  const { i18n } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { displaySnackBar } = useSnackBar()
  const { getItem, removeItem } = useLocalStorage()
  const { setLoggedOut, closeAllModals } = useStoreData()

  const apiPath = useSelector((state: State) => state.environment.API_PATH)
  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL
  ).open

  useEffect(() => {
    i18n.changeLanguage((getItem('LANG') || DEFAULT_LANG) as Lang)
    setupSocket(dispatch, navigate, removeItem, setLoggedOut, apiPath)

    window.addEventListener('popstate', () => {
      closeAllModals(dispatch)
    })
    return window.removeEventListener('popstate', () => {
      closeAllModals(dispatch)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSettled = (data, err) => {
    const token = getItem(X_AUTH_TOKEN)

    if (
      (token && err?.msg?.code === AppMsgCode.AuthenticationFailed) ||
      (!token && err?.msg?.code === AppMsgCode.IllegalAction)
    ) {
      removeItem(X_AUTH_TOKEN)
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
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          theme={(getItem('THEME') || DEFAULT_THEME) as Theme}
          closeOnClick
          hideProgressBar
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
