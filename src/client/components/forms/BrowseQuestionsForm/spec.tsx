import React from 'react'
import { render } from 'enzyme'

import BrowseQuestionsForm from './index'

describe('BrowseQuestionsForm component', () => {
  //
  it('should render', () => {
    const wrapper = render(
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
