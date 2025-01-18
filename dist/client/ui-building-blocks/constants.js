"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APP_ICONS = exports.AVATAR_DISPLAY_SIZE = exports.DEBUG_MODE = void 0;
const utils_1 = require("client/utils");
exports.DEBUG_MODE = false;
exports.AVATAR_DISPLAY_SIZE = {
    small: { width: '55px', height: '55px' },
    medium: { width: '90px', height: '90px' },
    large: { width: '250px', height: '250px' },
    xlarge: { width: utils_1.AVATAR_SIZE + 'px', height: utils_1.AVATAR_SIZE + 'px' },
};
exports.APP_ICONS = {
    ANGLE_DOUBLE_LEFT: 'angle double left',
    ANGLE_DOUBLE_RIGHT: 'angle double right',
    ANGLE_DOUBLE_UP: 'angle double up',
    ARROW_RIGHT: 'arrow right',
    BUG: 'bug',
    CHECK: 'check',
    CHEVRON_LEFT: 'left chevron',
    CHEVRON_RIGHT: 'right chevron',
    CLOSE: 'close',
    COPY_OUTLINE: 'copy outline',
    CREDITCARD_OUTLINE: 'credit card outline',
    CUBE: 'cube',
    DATABASE: 'database',
    DROPDOWN: 'dropdown',
    EYE: 'eye',
    EYE_SLASH: 'eye slash',
    HAND_POINTER: 'hand pointer',
    HOURGLASS_TWO: 'hourglass two',
    IDEA: 'idea',
    KEYBOARD_OUTLINE: 'keyboard outline',
    LOCK: 'lock',
    PICTURE: 'picture',
    QUESTION_CIRCLE: 'question circle',
    RANDOM: 'random',
    SEARCH: 'search',
    SECURITY: 'protect',
    SETTING: 'setting',
    SHARE: 'share',
    SHARE_SQUARE: 'share square',
    STAR: 'star',
    THUMBS_DOWN: 'thumbs down',
    THUMBS_UP: 'thumbs up',
    UNLOCK: 'unlock',
    USER: 'user',
    USER_CIRCLE: 'user circle',
    USER_DELETE: 'user delete',
    USER_PLUS: 'user plus',
    WARNING_SIGN: 'warning sign',
    WRITE: 'write',
};
//# sourceMappingURL=constants.js.map