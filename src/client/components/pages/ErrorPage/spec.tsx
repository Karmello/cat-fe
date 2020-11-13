import React from 'react'
import { mount } from 'enzyme'

import { ERROR_PAGE_RELOAD_DELAY } from 'utils/index'
import ErrorPage from './index'

describe('ErrorPage component', () => {
  it('should match snapshot', done => {
    const wrapper = mount(<ErrorPage />)
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      done()
    }, ERROR_PAGE_RELOAD_DELAY)
  })
})
