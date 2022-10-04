import { io } from 'socket.io-client'

import { SocketEvent, X_AUTH_TOKEN } from 'atw-shared/utils'
import { SOCKET_IO_PATH } from 'client/utils'

export const setupSocket = (dispatch, push, removeItem, setLoggedOut, apiPath) => {
  const socket = io(window.location.origin, { path: apiPath + SOCKET_IO_PATH })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    removeItem(X_AUTH_TOKEN)
    setLoggedOut(dispatch)
    push('/auth')
  })
}
