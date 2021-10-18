import 'core-js/stable'
import 'regenerator-runtime/runtime.js'

import render from './render'

import 'rsuite/dist/styles/rsuite-default.css'
import 'semantic-ui-css/semantic.min.css'
import 'react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css'
import './styles.css'

render()

// Create WebSocket connection.
const socket = new WebSocket('ws://localhost:9000')

// Connection opened
socket.addEventListener('open', event => {
  socket.send('Hello Server!')
})

// Listen for messages
socket.addEventListener('message', event => {
  console.log('Message from server ', event.data)
})
