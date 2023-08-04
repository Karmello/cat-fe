import { io, Socket } from 'socket.io-client'

import { SocketEvent } from 'atw-shared/utils'
import { removeLocalAuthUser } from 'client/services'

let socket: Socket

export const initSocket = async (dispatch, navigateTo, userId: string) => {
  socket = io(window.location.origin, { path: process.env.API_PATH + '/socket.io' })

  socket.on('connect', () => {
    socket.emit('room', 'user:' + userId)
  })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    removeLocalAuthUser()
    window.location.reload()
  })
}

export const killSocket = () => {
  socket?.disconnect()
}
