import { useNavigate } from 'react-router-dom'
import qs from 'qs'

type Args = {
  path: string
  query?: Record<string, string>
  replace?: boolean
  preventScroll?: boolean
}

export default () => {
  const navigate = useNavigate()

  const navigateTo = ({ path, query, replace = false, preventScroll = false }: Args) => {
    let finalPath = path
    if (query) finalPath += `?${qs.stringify(query)}`

    navigate(finalPath, { replace })

    if (!preventScroll) {
      window.scroll(0, 0)
    }
  }

  return {
    navigateTo,
  }
}
