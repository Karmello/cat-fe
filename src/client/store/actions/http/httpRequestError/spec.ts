import { ActionName } from 'utils/index'
import httpRequestError from './index'

describe('httpRequestError action', () => {
  //
  it('should return proper object', () => {
    expect(httpRequestError({ data: 100 })).toEqual({
      type: ActionName.HttpRequestError,
      payload: { data: 100 },
    })
  })
})
