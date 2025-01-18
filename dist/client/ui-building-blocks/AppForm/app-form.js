"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const AppForm = (props) => {
    const { children, onSubmit } = props;
    const filteredChildren = children.filter(child => child);
    return ((0, jsx_runtime_1.jsx)(semantic_imports_1.Form, { onSubmit: onSubmit, children: filteredChildren.map((child, i) => {
            const isLast = i === filteredChildren.length - 1;
            return ((0, jsx_runtime_1.jsxs)("div", { children: [isLast ? (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }) : null, child, !isLast ? (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }) : null] }, i));
        }) }));
};
exports.default = AppForm;
//# sourceMappingURL=app-form.js.map