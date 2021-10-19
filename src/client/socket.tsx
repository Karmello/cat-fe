import { io } from 'socket.io-client'
import { getStore } from 'client/store/index'

let socket

export const setupSocket = () => {
  const { API_URL } = getStore().getState().environment
  socket = io(API_URL)
  socket.on('reload', () => window.location.reload())
}

export const getSocket = () => socket
