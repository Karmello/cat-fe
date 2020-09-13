import React from 'react'
import { shallow } from 'enzyme'

import { TRemoteData } from 'utils/index'
import QuestionList from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('QuestionList component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionList
        dispatch={jest.fn()}
        remoteData={{ questions: { count: 0, data: [] } } as TRemoteData}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
