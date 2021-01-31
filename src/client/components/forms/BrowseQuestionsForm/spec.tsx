import React from 'react'
import { mount } from 'enzyme'

import { Filter, SortBy } from 'shared/utils/index'

import BrowseQuestionsForm from './index'
import View from './View'

jest.mock('client/http/index', () => ({
  getQuestionsRequest: () => Promise.resolve({ data: { count: 2 } }),
}))

describe('BrowseQuestionsForm component', () => {
  //
  let wrapper
  let scrollIntoView

  beforeAll(() => {
    scrollIntoView = jest.fn()
    window.scrollTo = jest.fn()
    document.getElementById = jest.fn(() => ({
      scrollIntoView,
    })) as any
    wrapper = mount(
      <BrowseQuestionsForm
        remoteData={{}}
        activePage={1}
        setActivePage={jest.fn()}
        browseQuestionsForm={{}}
        children={() => null}
      />
    )
  })

  beforeEach(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should run onSubmit method', done => {
    const onSubmit = wrapper.find(View).prop('onSubmit')
    const values = {
      filter: Filter.All,
      sortBy: SortBy.DateCreated,
      keywords: 'sport nba',
      keywordsMode: Filter.Any,
    }
    onSubmit(values).then(() => {
      done()
    })
  })
})
