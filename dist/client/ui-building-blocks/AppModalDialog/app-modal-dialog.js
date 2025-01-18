"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_modal_dialog_module_scss_1 = __importDefault(require("./app-modal-dialog.module.scss"));
const AppModalDialog = ({ id, open, loading = false, size = 'small', onClose, Header, Content, Actions, }) => {
    return ((0, jsx_runtime_1.jsx)(semantic_imports_1.Modal, { className: (0, classnames_1.default)(app_modal_dialog_module_scss_1.default.appModalDialog, app_modal_dialog_module_scss_1.default[size], size === 'small' && app_modal_dialog_module_scss_1.default.enterAnimation), "data-testid": "app-modal-dialog", id: id, open: open, size: size, onClose: onClose, centered: true, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppLoader, { active: loading, children: (0, jsx_runtime_1.jsxs)("div", { className: app_modal_dialog_module_scss_1.default.container, children: [Header && (0, jsx_runtime_1.jsx)("div", { className: app_modal_dialog_module_scss_1.default.header, children: Header }), (0, jsx_runtime_1.jsxs)("div", { id: "app-modal-content", className: app_modal_dialog_module_scss_1.default.content, children: [Content, (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {})] }), Actions && (0, jsx_runtime_1.jsx)("div", { className: app_modal_dialog_module_scss_1.default.actions, children: Actions })] }) }) }));
};
exports.default = AppModalDialog;
//# sourceMappingURL=app-modal-dialog.js.map