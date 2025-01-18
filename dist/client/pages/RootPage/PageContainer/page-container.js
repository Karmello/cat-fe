"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const page_container_module_scss_1 = __importDefault(require("./page-container.module.scss"));
const PageContainer = ({ children }) => {
    return ((0, jsx_runtime_1.jsxs)("div", { "data-testid": "page-container", className: page_container_module_scss_1.default.pageContainer, children: [children, (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xlarge" })] }));
};
exports.default = PageContainer;
//# sourceMappingURL=page-container.js.map