import { io, Socket } from 'socket.io-client'

import { SocketEvent, IUser, AccountStatus } from 'atw-shared/utils'
import { SOCKET_IO_PATH } from 'client/utils'
import { getStore } from 'client/store'
import { setUser, setAccountStatus } from 'client/store/actions'
import { getHistory } from 'client/setup/render'
import { setLoggedOut } from 'client/hooks/useStoreData/useStoreData'

let socket: Socket

export const setupSocket = () => {
  const { push } = getHistory()
  const { dispatch, getState } = getStore()

  const { API_PATH } = getState().environment

  socket = io(window.location.origin, { path: API_PATH + SOCKET_IO_PATH })

  socket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  socket.on(SocketEvent.Logout, () => {
    setLoggedOut()
    push('/auth')
  })

  socket.on(SocketEvent.FullAccountUpdate, (data: IUser) => {
    dispatch(setUser(data))
    if (data.config.payment) dispatch(setAccountStatus(AccountStatus.PAID))
  })
}

export const getSocket = (): Socket => socket
