/* eslint-disable react-hooks/rules-of-hooks */
import { io, Socket } from 'socket.io-client'
import { useHistory } from 'react-router-dom'

import { SocketEvent, X_AUTH_TOKEN } from 'atw-shared/utils'
import { SOCKET_IO_PATH } from 'client/utils'
import { getStore } from 'client/store'
import { useStoreData, useLocalStorage } from 'client/hooks'

let socket: Socket

export const setupSocket = () => {
  const { getState } = getStore()
  const { setLoggedOut } = useStoreData()
  const { removeItem } = useLocalStorage()

  const { API_PATH } = getState().environment

  socket = io(window.location.origin, { path: API_PATH + SOCKET_IO_PATH })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    const { push } = useHistory()
    removeItem(X_AUTH_TOKEN)
    setLoggedOut()
    push('/auth')
  })
}

export const getSocket = (): Socket => socket
