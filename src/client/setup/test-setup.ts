import React from 'react'

import '@testing-library/jest-dom'

require('jest-fetch-mock').enableMocks()

global.React = React
global.scrollTo = jest.fn()

jest.mock('react-i18next', () => ({
  ...jest.requireActual('react-i18next'),
  useTranslation: () => ({
    t: () => '',
  }),
}))

window.open = jest.fn()
