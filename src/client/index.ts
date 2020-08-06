/* istanbul ignore file */

import 'core-js/stable'
import 'regenerator-runtime/runtime.js'

import { unregister } from './../serviceWorker'
import render from 'client/render/index'

import 'semantic-ui-css/semantic.min.css'
import './style.css'

unregister()
render()
