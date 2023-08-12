import { useNavigate, useLocation } from 'react-router-dom'
// import { useQueryClient } from '@tanstack/react-query'
import qs from 'qs'

type Args = {
  path: string
  query?: Record<string, string>
  replaceInHistory?: boolean
  blockIfReqOn?: boolean
}

export default () => {
  const location = useLocation()
  const navigate = useNavigate()
  // const queryClient = useQueryClient()

  const navigateTo = ({
    path,
    query,
    replaceInHistory = false, // blockIfReqOn = false,
  }: Args) => {
    // if (blockIfReqOn) {
    //   if (queryClient.isFetching() || queryClient.isMutating()) {
    //     console.info('History navigation skipped')
    //     return
    //   }
    // }

    let currentPath = location.pathname
    if (location.search) currentPath += location.search

    let finalPath = path
    if (query) finalPath += `?${qs.stringify(query)}`

    if (finalPath !== currentPath) {
      if (replaceInHistory) {
        navigate(finalPath, { replace: true })
      } else {
        navigate(finalPath)
      }
      window.scrollTo(0, 0)
    }
  }

  return {
    navigateTo,
  }
}
