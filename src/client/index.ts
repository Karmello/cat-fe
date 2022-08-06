import 'regenerator-runtime/runtime.js'

import render from './setup/render'
import { setupSocket } from './setup/socket'

import './dictionary/i18n'

import 'rsuite/dist/styles/rsuite-default.css'
import 'semantic-ui-css/semantic.min.css'
import 'react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css'
import './styles.css'

render()
setupSocket()
