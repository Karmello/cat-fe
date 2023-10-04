import React from 'react'
import '@testing-library/jest-dom'
import { enableFetchMocks } from 'jest-fetch-mock'

import { Lang } from 'atw-shared/utils'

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

enableFetchMocks()
