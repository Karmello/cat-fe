import 'core-js/stable'
import 'regenerator-runtime/runtime.js'

import render from './render'
import { setupSocket } from './socket'

import 'rsuite/dist/styles/rsuite-default.css'
import 'semantic-ui-css/semantic.min.css'
import 'react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css'
import './styles.css'

render()
setupSocket()
