"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const classnames_1 = __importDefault(require("classnames"));
const app_group_module_scss_1 = __importDefault(require("./app-group.module.scss"));
const AppGroup = (props) => {
    const { children, alignment = 'horizontal', position = 'left', fullWidth = false, size, gapSize = 'xsmall', } = props;
    return ((0, jsx_runtime_1.jsx)("div", { className: (0, classnames_1.default)(app_group_module_scss_1.default.appGroup, app_group_module_scss_1.default[alignment], app_group_module_scss_1.default[gapSize], fullWidth
            ? fullWidth === 'mobile'
                ? app_group_module_scss_1.default.fullWidthMobile
                : app_group_module_scss_1.default.fullWidth
            : undefined, app_group_module_scss_1.default[position]), children: children.map((child, i) => {
            const props = { position, fullWidth };
            if (size)
                props.size = size;
            return child ? (0, jsx_runtime_1.jsx)("div", { children: (0, react_1.cloneElement)(child, props) }, i) : null;
        }) }));
};
exports.default = AppGroup;
//# sourceMappingURL=app-group.js.map