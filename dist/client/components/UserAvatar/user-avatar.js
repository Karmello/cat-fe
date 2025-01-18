"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const UserAvatar = ({ userId, size = 'medium', rounded = true, popupContent, onClick, }) => {
    const { awsBucketUrl } = (0, hooks_1.useEnvContext)();
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppPopup, { text: popupContent, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppBlobImage, { size: size, rounded: rounded, src: (0, services_1.getUserAvatarUrl)(awsBucketUrl, userId), defaultImg: (0, services_1.getAssetUrl)('avatar-default.png'), onClick: onClick }) }));
};
exports.default = UserAvatar;
//# sourceMappingURL=user-avatar.js.map