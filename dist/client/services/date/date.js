"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatTimestamp = exports.humanizeDuration = exports.humanizeFromToNow = void 0;
const date_fns_1 = require("date-fns");
const locale_1 = require("date-fns/locale");
const utils_1 = require("client/utils");
const locales = { pl: locale_1.pl, en: locale_1.enUS };
const humanizeFromToNow = (timestamp, appLang) => {
    if (!timestamp) {
        return null;
    }
    return (0, date_fns_1.formatDistanceToNow)(timestamp, {
        addSuffix: true,
        locale: locales[appLang.toLowerCase()],
    });
};
exports.humanizeFromToNow = humanizeFromToNow;
const humanizeDuration = (date, baseDate, appLang) => {
    if (!date || !baseDate) {
        return null;
    }
    return (0, date_fns_1.formatDuration)((0, date_fns_1.intervalToDuration)({
        start: baseDate,
        end: date,
    }), {
        locale: locales[appLang.toLowerCase()],
    });
};
exports.humanizeDuration = humanizeDuration;
const formatTimestamp = (timestamp, appLang) => {
    if (!timestamp) {
        return null;
    }
    return (0, date_fns_1.format)(timestamp, utils_1.DATE_TIME_FORMAT, {
        locale: locales[appLang.toLowerCase()],
    });
};
exports.formatTimestamp = formatTimestamp;
//# sourceMappingURL=date.js.map