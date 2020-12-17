import React from 'react'
import { mount } from 'enzyme'

import { READ_QUESTIONS_MAX, Filter } from 'shared/utils/index'
import { TRemoteData, BROWSE_PAGE_CONFIG, SortBy } from 'utils/index'
import { getLocalItem } from 'client/helpers/index'

import BrowseQuestionsForm, { getRequestParams } from './index'
import View from './View'

jest.mock('client/http/index', () => ({
  readQuestionsRequest: () => Promise.resolve({ data: { count: 2 } }),
}))

describe('BrowseQuestionsForm component', () => {
  //
  let wrapper
  let dispatch
  let scrollIntoView

  beforeAll(() => {
    dispatch = jest.fn()
    scrollIntoView = jest.fn()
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

  it('should run getRequestParams method', () => {
    expect(
      getRequestParams(
        {} as TRemoteData,
        {
          filter: Filter.Created,
          sortBy: SortBy.DateCreated,
          keywords: '',
          keywordsMode: Filter.Any,
        },
        1,
        false
      )
    ).toEqual({
      userId: undefined,
      skip: 0,
      limit: READ_QUESTIONS_MAX,
      [SortBy.DateCreated]: -1,
      selfAnswered: 0,
      keywords: '',
      keywordsMode: undefined,
    })
  })
})
