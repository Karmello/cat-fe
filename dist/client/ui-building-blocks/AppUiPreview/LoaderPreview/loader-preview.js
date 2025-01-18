"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const loader_preview_module_scss_1 = __importDefault(require("./loader-preview.module.scss"));
const LoaderPreview = () => {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { headerProps: { text: 'Default', marginBottom: 'small' }, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppLoader, {}) }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { headerProps: { text: 'Absolutely centered', marginBottom: 'small' }, children: (0, jsx_runtime_1.jsx)("div", { className: loader_preview_module_scss_1.default.loaderContainer, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppLoader, { absolute: true }) }) })] }));
};
exports.default = LoaderPreview;
//# sourceMappingURL=loader-preview.js.map