import { Filter } from 'shared/utils/index'
import { SortBy } from 'utils/index'

import {
  getOnFilterChangeHandler,
  getOnSortByChangeHandler,
  getOnKeywordsChangeHandler,
  getOnKeywordsModeChangeHandler,
  getOnSubmitClickHandler,
} from './handlers'

describe('BrowseQuestionsForm handler', () => {
  //
  let setFieldValue
  let setFieldError
  let setActivePage
  let click
  let e
  let getElementById

  beforeAll(() => {
    setFieldValue = jest.fn()
    setFieldError = jest.fn()
    setActivePage = jest.fn()
    click = jest.fn()
    e = new Event('e')
    getElementById = jest.fn(() => ({
      click,
    }))
    document.getElementById = getElementById
  })

  beforeEach(() => jest.clearAllMocks())

  it('getOnFilterChangeHandler', () => {
    const handler = getOnFilterChangeHandler(setFieldValue, setActivePage)
    handler(e, { value: Filter.CreatedByYou })
    expect(setFieldValue).toHaveBeenCalledWith('filter', Filter.CreatedByYou)
    expect(setActivePage).toHaveBeenCalledWith(1)
    expect(getElementById).toHaveBeenCalledWith('hiddenSearchQuestionsButton')
    expect(click).toHaveBeenCalledTimes(1)
  })

  it('getOnSortByChangeHandler', () => {
    const handler = getOnSortByChangeHandler(setFieldValue, setActivePage)
    handler(e, { value: SortBy.DateCreated })
    expect(setFieldValue).toHaveBeenCalledWith('sortBy', SortBy.DateCreated)
    expect(setActivePage).toHaveBeenCalledWith(1)
    expect(getElementById).toHaveBeenCalledWith('hiddenSearchQuestionsButton')
    expect(click).toHaveBeenCalledTimes(1)
  })

  it('getOnKeywordsChangeHandler', () => {
    const handler = getOnKeywordsChangeHandler(setFieldValue, setFieldError)
    handler(e, { value: 'sport nba' })
    expect(setFieldValue).toHaveBeenCalledWith('keywords', 'sport nba')
    expect(setFieldError).toHaveBeenCalledWith('keywords', undefined)
    expect(getElementById).not.toHaveBeenCalled()
    expect(click).not.toHaveBeenCalled()
  })

  it('getOnKeywordsModeChangeHandler', () => {
    const handler = getOnKeywordsModeChangeHandler(setFieldValue, setActivePage)
    handler(e, { value: Filter.All })
    expect(setFieldValue).toHaveBeenCalledWith('keywordsMode', Filter.All)
    expect(setActivePage).toHaveBeenCalledWith(1)
    expect(getElementById).toHaveBeenCalledWith('hiddenSearchQuestionsButton')
    expect(click).toHaveBeenCalledTimes(1)
  })

  it('getOnSubmitClickHandler', () => {
    getOnSubmitClickHandler(setActivePage)()
    expect(setFieldValue).not.toHaveBeenCalled()
    expect(setActivePage).toHaveBeenCalledWith(1)
    expect(getElementById).not.toHaveBeenCalled()
    expect(click).not.toHaveBeenCalled()
  })
})
