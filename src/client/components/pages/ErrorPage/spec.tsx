import React from 'react'
import { mount } from 'enzyme'

import { AppError } from 'shared/utils/index'
import { ERROR_PAGE_RELOAD_DELAY } from 'utils/index'
import ErrorPage from './index'

describe('ErrorPage component', () => {
  it('should match snapshot', done => {
    const wrapper = mount(
      <ErrorPage.WrappedComponent dispatch={jest.fn()} error={AppError.NoSuchQuestionError} />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      done()
    }, ERROR_PAGE_RELOAD_DELAY)
  })
})
