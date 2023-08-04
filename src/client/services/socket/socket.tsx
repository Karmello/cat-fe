import { io } from 'socket.io-client'

import { SocketEvent } from 'atw-shared/utils'
import { setLoggedOut, removeLocalAuthUser } from 'client/services'

export const initSocket = async (dispatch, navigateTo) => {
  const socket = io(window.location.origin, { path: process.env.API_PATH + '/socket.io' })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    removeLocalAuthUser()
    setLoggedOut(dispatch)
    navigateTo({ path: '/auth' })
  })
}
