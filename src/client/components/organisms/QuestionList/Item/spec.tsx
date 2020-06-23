import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import Item from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('Item component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <Item
        index={0}
        selected={false}
        data={dbQuestionMock}
        loggedIn={false}
        onClick={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
