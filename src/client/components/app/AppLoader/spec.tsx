import React from 'react'
import { shallow } from 'enzyme'

import AppLoader from './index'

describe('AppLoader component', () => {
  //
  it('should match snapshot when isLoading false and currentQuestionId passed', () => {
    const wrapper = shallow(
      <AppLoader.WrappedComponent isLoading={false} currentQuestionId="1234" />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should match snapshot when isLoading true and currentQuestionId not passed', () => {
    const wrapper = shallow(
      <AppLoader.WrappedComponent isLoading={true} currentQuestionId={null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
