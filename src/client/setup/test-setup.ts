import React from 'react'
import '@testing-library/jest-dom'

import { Lang } from 'atw-shared/utils'

require('jest-fetch-mock').enableMocks()

global.React = React
global.scrollTo = jest.fn()

const mockI18n = {
  language: Lang.EN,
}

jest.mock('react-i18next', () => ({
  ...jest.requireActual('react-i18next'),
  useTranslation: () => ({
    t: () => '',
    i18n: mockI18n,
  }),
}))

window.open = jest.fn()
