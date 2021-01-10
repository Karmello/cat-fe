import React from 'react'
import { mount } from 'enzyme'

import { ERROR_PAGE_RELOAD_DELAY, PageError } from 'utils/index'
import ErrorPage from './index'

describe('ErrorPage component', () => {
  it('should match snapshot', done => {
    const wrapper = mount(
      <ErrorPage.WrappedComponent dispatch={jest.fn()} error={PageError.NoSuchQuestionError} />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      done()
    }, ERROR_PAGE_RELOAD_DELAY)
  })
})
