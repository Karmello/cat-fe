import { AppMsgCode, AppMsgType } from 'atw-shared/utils'

import {
  displaySnackBar,
  displayRequestTimeoutError,
  displaySomethingWentWrongError,
} from './snackBar'

jest.mock('client/dictionary/i18n', () => ({
  t: (key: string): string => {
    return {
      'apiMsgs.ACTIVATION_LINK_SENT': 'activation link sent',
      'common.errors.requestTimeout': 'request timeout',
      'common.errors.somethingWentWrong': 'something went wrong',
    }[key]
  },
}))

const mockSuccessToast = jest.fn()
const mockInfoToast = jest.fn()
const mockErrorToast = jest.fn()

jest.mock('react-toastify', () => ({
  toast: {
    success: (msg: string) => mockSuccessToast(msg),
    info: (msg: string) => mockInfoToast(msg),
    error: (msg: string) => mockErrorToast(msg),
  },
}))

const windowOpenSpy = jest.spyOn(window, 'open')

describe('services / snackBar', () => {
  beforeEach(() => {
    mockSuccessToast.mockClear()
    mockInfoToast.mockClear()
    mockErrorToast.mockClear()
    windowOpenSpy.mockClear()
  })

  describe('displaySnackBar', () => {
    it('should display info toast with a proper message', () => {
      displaySnackBar({
        code: AppMsgCode.ActivationLinkSent,
        type: AppMsgType.Info,
      })
      expect(mockInfoToast).toHaveBeenCalledTimes(1)
      expect(mockInfoToast).toHaveBeenCalledWith('activation link sent')
    })

    it('should display info toast with a custom message', () => {
      displaySnackBar({ type: AppMsgType.Info, text: 'message' })
      expect(mockInfoToast).toHaveBeenCalledTimes(1)
      expect(mockInfoToast).toHaveBeenCalledWith('message')
    })
  })

  describe('displayRequestTimeoutError', () => {
    it('should display error toast with a proper message', () => {
      displayRequestTimeoutError()
      expect(mockErrorToast).toHaveBeenCalledTimes(1)
      expect(mockErrorToast).toHaveBeenCalledWith('request timeout')
    })
  })

  describe('displaySomethingWentWrongError', () => {
    it('should display error toast with a proper message', () => {
      displaySomethingWentWrongError()
      expect(mockErrorToast).toHaveBeenCalledTimes(1)
      expect(mockErrorToast).toHaveBeenCalledWith('something went wrong')
    })
  })
})
