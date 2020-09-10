/* istanbul ignore file */

import 'core-js/stable'
import 'regenerator-runtime/runtime.js'

import { unregister } from './../serviceWorker'
import render from 'client/render/index'

import 'rsuite/dist/styles/rsuite-default.css'
import 'semantic-ui-css/semantic.min.css'
import 'react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css'
import './style.css'

unregister()
render()
