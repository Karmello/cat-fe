import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import BrowseQuestionsPage from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('BrowseQuestionsPage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(
      <BrowseQuestionsPage.WrappedComponent
        remoteData={{
          questions: {
            count: 1,
            data: [dbQuestionMock],
          },
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
