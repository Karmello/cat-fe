"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NO = exports.YES = exports.DEFAULT_LANG = exports.DEFAULT_THEME = exports.COUNTRY_FLAG_SIZE = exports.AVATAR_SIZE = exports.MIN_REQ_TIME_MS = exports.TEN_MINUTES_IN_MS = exports.DATE_PICKER_LOCALES = exports.DATE_TIME_FORMAT = exports.STRIPE_HOME_PAGE = exports.APP_EMAIL = exports.APP_NAME_SHORT = exports.APP_NAME = void 0;
const utils_1 = require("cat-shared/utils");
exports.APP_NAME = 'Can Answer That ?';
exports.APP_NAME_SHORT = 'CAT';
exports.APP_EMAIL = 'cat.web.app@gmail.com';
exports.STRIPE_HOME_PAGE = 'https://stripe.com';
exports.DATE_TIME_FORMAT = 'd MMMM yyyy, hh:mm:ss';
exports.DATE_PICKER_LOCALES = {
    [utils_1.Lang.EN]: 'en-US',
    [utils_1.Lang.PL]: 'pl-PL',
};
exports.TEN_MINUTES_IN_MS = 1000 * 60 * 10;
exports.MIN_REQ_TIME_MS = 200;
exports.AVATAR_SIZE = 300;
exports.COUNTRY_FLAG_SIZE = 48;
exports.DEFAULT_THEME = 'light';
exports.DEFAULT_LANG = utils_1.Lang.EN;
exports.YES = 'yes';
exports.NO = 'no';
//# sourceMappingURL=constants.js.map