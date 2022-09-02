import { io, Socket } from 'socket.io-client'

import { SocketEvent } from 'atw-shared/utils'
import { SOCKET_IO_PATH } from 'client/utils'
import { getStore } from 'client/store'

let socket: Socket

export const setupSocket = () => {
  const { API_PATH } = getStore().getState().environment
  socket = io(window.location.origin, { path: API_PATH + SOCKET_IO_PATH })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })
}

export const getSocket = (): Socket => socket
