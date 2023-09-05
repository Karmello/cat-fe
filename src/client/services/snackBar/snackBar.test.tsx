import { render, screen, fireEvent } from '@testing-library/react'

import { AppMsgCode, AppMsgType } from 'atw-shared/utils'

import {
  displaySnackBar,
  displaySnackBarWithLink,
  displayRequestTimeoutError,
  displaySomethingWentWrongError,
  Link,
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

  describe('displaySnackBarWithLink', () => {
    it('should display success toast', () => {
      displaySnackBarWithLink(
        { type: AppMsgType.Success, text: 'success message' },
        { linkText: 'link text', href: 'href' }
      )
      expect(mockSuccessToast).toHaveBeenCalledTimes(1)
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

  describe('Link component', () => {
    it('should render', () => {
      render(<Link text="text" linkText="link text" href="href" />)
      screen.getByText('text')
      screen.getByText('link text')
    })

    it('should click on link button', () => {
      render(<Link text="text" linkText="link text" href="href" />)
      fireEvent.click(screen.getByText('link text'))
      expect(windowOpenSpy).toHaveBeenCalledTimes(1)
      expect(windowOpenSpy).toHaveBeenCalledWith('href', '_blank')
    })
  })
})
