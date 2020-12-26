import React from 'react'
import { mount } from 'enzyme'

import { Filter, SortBy } from 'shared/utils/index'
import { BROWSE_PAGE_CONFIG } from 'utils/index'
import { getLocalItem } from 'client/helpers/index'

import BrowseQuestionsForm from './index'
import View from './View'

jest.mock('client/http/index', () => ({
  getQuestionsRequest: () => Promise.resolve({ data: { count: 2 } }),
}))

describe('BrowseQuestionsForm component', () => {
  //
  let wrapper
  let dispatch
  let scrollIntoView

  beforeAll(() => {
    dispatch = jest.fn()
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
        initialValues
        filterByOtherUser={false}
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
      expect(getLocalItem(BROWSE_PAGE_CONFIG)).toEqual(JSON.stringify({ ...values, activePage: 1 }))
      expect(dispatch).toHaveBeenCalledTimes(0)
      expect(document.getElementById).toHaveBeenCalledWith('questionListSection')
      expect(scrollIntoView).toHaveBeenCalledTimes(1)
      done()
    })
  })
})
