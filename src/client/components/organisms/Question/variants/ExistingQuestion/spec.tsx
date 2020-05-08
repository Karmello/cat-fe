import React from 'react'
import { shallow } from 'enzyme'

import { ExistingQuestion } from './index'
import { dbQuestionMock, answerMock, dbUserMock } from 'mocks/index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('ExistingQuestion variant', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <ExistingQuestion
        isLoading={false}
        inputData={dbQuestionMock}
        formValues={answerMock}
        userData={dbUserMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
