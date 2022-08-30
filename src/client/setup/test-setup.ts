process.env.APP_LANG = 'EN'

import React from 'react'

require('jest-fetch-mock').enableMocks()

global.React = React
global.scrollTo = jest.fn()
