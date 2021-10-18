import 'core-js/stable'
import 'regenerator-runtime/runtime.js'
import { io } from 'socket.io-client'

import render from './render'

import 'rsuite/dist/styles/rsuite-default.css'
import 'semantic-ui-css/semantic.min.css'
import 'react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css'
import './styles.css'

const socket = io('https://localhost:9000')

socket.on('payment_done', data => {
  console.log(data)
})

render()
