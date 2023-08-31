import React from 'react'

import '@testing-library/jest-dom'

require('jest-fetch-mock').enableMocks()

global.React = React
global.scrollTo = jest.fn()
