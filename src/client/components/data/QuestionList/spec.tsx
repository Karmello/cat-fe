import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import QuestionList from './index'

describe('QuestionList component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionList remoteData={{ questions: { count: 0, data: [] } }} onItemClick={() => null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
