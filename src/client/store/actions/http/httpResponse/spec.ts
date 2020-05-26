import { ActionName } from 'utils/index'
import httpResponse from './index'

describe('httpResponse action', () => {
  //
  it('should return proper object', () => {
    expect(httpResponse({ data: 100 })).toEqual({
      type: ActionName.HttpResponse,
      payload: { data: 100 },
    })
  })
})
