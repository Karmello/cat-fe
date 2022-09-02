import { io, Socket } from 'socket.io-client'

import { SocketEvent } from 'atw-shared/utils'
import { SOCKET_IO_PATH } from 'client/utils'
import { getStore } from 'client/store'
import { getHistory } from 'client/setup/render'
import { setLoggedOut } from 'client/hooks/useStoreData/useStoreData'

let socket: Socket

export const setupSocket = () => {
  const { API_PATH } = getStore().getState().environment
  const history = getHistory()

  socket = io(window.location.origin, { path: API_PATH + SOCKET_IO_PATH })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    setLoggedOut()
    history.push('/auth')
  })
}

export const getSocket = (): Socket => socket
