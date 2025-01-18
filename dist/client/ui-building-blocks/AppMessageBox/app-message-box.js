"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_message_box_module_scss_1 = __importDefault(require("./app-message-box.module.scss"));
const AppMessageBox = (props) => {
    const { paragraphs = [], size = 'medium', imgNode = null, headerNode = null, buttonNode = null, } = props;
    return ((0, jsx_runtime_1.jsxs)("div", { className: app_message_box_module_scss_1.default.appMessageBox, children: [imgNode && (0, jsx_runtime_1.jsx)("div", { className: app_message_box_module_scss_1.default.imgNode, children: imgNode }), (0, jsx_runtime_1.jsxs)("div", { className: app_message_box_module_scss_1.default.contentContainer, children: [headerNode && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [headerNode, (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" })] })), paragraphs.map((p, i) => ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: p, size: size, marginBottom: i < paragraphs.length - 1 ? 'xxsmall' : false }) }, i))), buttonNode && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), buttonNode] }))] })] }));
};
exports.default = AppMessageBox;
//# sourceMappingURL=app-message-box.js.map