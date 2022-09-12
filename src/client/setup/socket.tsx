import { io } from 'socket.io-client'
import { Store } from 'redux'
import { useHistory } from 'react-router-dom'

import { SocketEvent, X_AUTH_TOKEN } from 'atw-shared/utils'
import { SOCKET_IO_PATH } from 'client/utils'
import { useStoreData, useLocalStorage } from 'client/hooks'

export const setupSocket = (store: Store) => {
  const { API_PATH } = store.getState().environment

  const socket = io(window.location.origin, { path: API_PATH + SOCKET_IO_PATH })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    const { push } = useHistory()
    const { setLoggedOut } = useStoreData()
    const { removeItem } = useLocalStorage()

    removeItem(X_AUTH_TOKEN)
    setLoggedOut(store.dispatch)
    push('/auth')
  })
}
