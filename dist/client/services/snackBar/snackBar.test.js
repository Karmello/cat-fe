"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
const snackBar_1 = require("./snackBar");
jest.mock('client/dictionary/i18n', () => ({
    t: (key) => {
        return {
            'apiMsgs.ACTIVATION_LINK_SENT': 'activation link sent',
            'common.errors.requestTimeout': 'request timeout',
            'common.errors.somethingWentWrong': 'something went wrong',
        }[key];
    },
}));
const mockSuccessToast = jest.fn();
const mockInfoToast = jest.fn();
const mockErrorToast = jest.fn();
jest.mock('react-toastify', () => ({
    toast: {
        success: (msg) => mockSuccessToast(msg),
        info: (msg) => mockInfoToast(msg),
        error: (msg) => mockErrorToast(msg),
    },
}));
const windowOpenSpy = jest.spyOn(window, 'open');
describe('services / snackBar', () => {
    beforeEach(() => {
        mockSuccessToast.mockClear();
        mockInfoToast.mockClear();
        mockErrorToast.mockClear();
        windowOpenSpy.mockClear();
    });
    describe('displaySnackBar', () => {
        it('should display info toast with a proper message', () => {
            (0, snackBar_1.displaySnackBar)({
                code: utils_1.AppMsgCode.ActivationLinkSent,
                type: utils_1.AppMsgType.Info,
            });
            expect(mockInfoToast).toHaveBeenCalledTimes(1);
            expect(mockInfoToast).toHaveBeenCalledWith('activation link sent');
        });
        it('should display info toast with a custom message', () => {
            (0, snackBar_1.displaySnackBar)({ type: utils_1.AppMsgType.Info, text: 'message' });
            expect(mockInfoToast).toHaveBeenCalledTimes(1);
            expect(mockInfoToast).toHaveBeenCalledWith('message');
        });
    });
    describe('displayRequestTimeoutError', () => {
        it('should display error toast with a proper message', () => {
            (0, snackBar_1.displayRequestTimeoutError)();
            expect(mockErrorToast).toHaveBeenCalledTimes(1);
            expect(mockErrorToast).toHaveBeenCalledWith('request timeout');
        });
    });
    describe('displaySomethingWentWrongError', () => {
        it('should display error toast with a proper message', () => {
            (0, snackBar_1.displaySomethingWentWrongError)();
            expect(mockErrorToast).toHaveBeenCalledTimes(1);
            expect(mockErrorToast).toHaveBeenCalledWith('something went wrong');
        });
    });
});
//# sourceMappingURL=snackBar.test.js.map