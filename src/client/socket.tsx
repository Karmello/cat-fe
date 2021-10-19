import { io, Socket } from 'socket.io-client'

import { SocketEvent } from 'shared/utils/index'
import { getStore } from 'client/store/index'

let socket: Socket

export const setupSocket = () => {
  const { API_URL } = getStore().getState().environment
  socket = io(API_URL)
  socket.on(SocketEvent.AppReload, () => window.location.reload())
}

export const getSocket = (): Socket => socket
