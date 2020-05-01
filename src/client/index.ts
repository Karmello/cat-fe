/* istanbul ignore file */

import 'core-js/stable'
import 'regenerator-runtime/runtime.js'

import { unregister } from './../serviceWorker'
import render from 'client/render'
import { Env } from 'shared/utils/index'

import './index.css'

if (process.env.REACT_APP_ENV === Env.Local) {
  window.addEventListener(
    'load',
    () => (document.getElementById('App').style.visibility = 'visible')
  )
}

unregister()
render()
