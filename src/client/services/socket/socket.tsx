import { io, Socket } from 'socket.io-client'

import { SocketEvent } from 'atw-shared/utils'
import { setLoggedOut, removeLocalAuthUser } from 'client/services'

let socket: Socket

export const initSocket = async (
  dispatch,
  navigateTo,
  apiPath: string,
  userId: string
) => {
  socket = io(window.location.origin, { path: apiPath + '/socket.io' })

  socket.on('connect', () => {
    socket.emit('room', 'user:' + userId)
  })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    removeLocalAuthUser()
    setLoggedOut(dispatch)
    navigateTo({ path: '/auth' })
  })
}

export const killSocket = () => {
  socket.disconnect()
}
