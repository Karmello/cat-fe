import { useMemo } from 'react'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClientProvider, QueryClient, QueryCache } from '@tanstack/react-query'

import { WABBProvider } from '@karmello/wa-bb'
import { AppMsgCode, Filter } from 'cat-shared/utils'
import { RootPage } from 'client/pages'
import { getLocalAuthUser, removeLocalAuthUser } from 'client/services'
import { useAppContext, usePageStateContext, useModalDialogContext } from 'client/hooks'

const App = () => {
  const { theme, setAuthUser } = useAppContext()
  const { setSettingsPageState, setBrowseQuestionsPageState, setRandomizerCategory } =
    usePageStateContext()
  const { closeAllModals } = useModalDialogContext()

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
        filter: Filter.Answered,
        category: 'any',
        search: '',
        pageNo: 1,
      }))
      setAuthUser(null)
      setRandomizerCategory('any')
      closeAllModals()
      window.location.reload()
    }
  }

  const queryClient = useMemo(() => {
    return new QueryClient({
      defaultOptions: {
        queries: {
          refetchOnWindowFocus: false,
          retry: false,
        },
        mutations: {
          retry: false,
          onSettled,
        },
      },
      // queryCache: new QueryCache({
      //   onSettled
      // })
    })
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <WABBProvider theme={theme}>
        <div id="App">
          <RootPage />
        </div>
      </WABBProvider>
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}

export default App
