import React from 'react'
import { shallow } from 'enzyme'

import AppLoader from './index'

describe('AppLoader component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AppLoader.WrappedComponent isLoading={false} currentQuestionId="1234" />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
