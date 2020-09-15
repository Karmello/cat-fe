import React from 'react'
import { shallow } from 'enzyme'

import BrowseQuestionsForm from './index'

describe('BrowseQuestionsForm component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <BrowseQuestionsForm
        dispatch={jest.fn()}
        remoteData={{}}
        activePage={1}
        setActivePage={jest.fn()}
        initialValues
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
