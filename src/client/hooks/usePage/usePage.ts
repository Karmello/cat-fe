import { useNavigate } from 'react-router-dom'
import qs from 'qs'

type Args = {
  path: string
  query?: Record<string, string>
  replace?: boolean
}

export default () => {
  const navigate = useNavigate()

  const navigateTo = ({ path, query, replace = false }: Args) => {
    let finalPath = path
    if (query) finalPath += `?${qs.stringify(query)}`

    navigate(finalPath, { preventScrollReset: true, replace })
  }

  return {
    navigateTo,
  }
}
