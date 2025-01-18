"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const question_answers_list_item_module_scss_1 = __importDefault(require("./question-answers-list-item.module.scss"));
const QuestionAnswersListItem = ({ last, disabled, marked, correct, highlightOnHover, editMode, content, checkBox, count, onClick, }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const onItemClick = () => {
        if (disabled)
            return;
        onClick === null || onClick === void 0 ? void 0 : onClick();
    };
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: (0, classnames_1.default)(question_answers_list_item_module_scss_1.default.table, highlightOnHover && !disabled && question_answers_list_item_module_scss_1.default.tableHovered, marked && question_answers_list_item_module_scss_1.default.marked, editMode && question_answers_list_item_module_scss_1.default.editMode, !disabled && onClick ? question_answers_list_item_module_scss_1.default.pointer : undefined), onClick: onItemClick, children: [(0, jsx_runtime_1.jsx)("div", { className: question_answers_list_item_module_scss_1.default.background, style: { width: ((count === null || count === void 0 ? void 0 : count.percentage) || 0) + '%' } }), (0, jsx_runtime_1.jsxs)("div", { className: question_answers_list_item_module_scss_1.default.cellsContainer, children: [checkBox && ((0, jsx_runtime_1.jsx)("div", { className: question_answers_list_item_module_scss_1.default.leftCell, children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Checkbox, Object.assign({ className: question_answers_list_item_module_scss_1.default.checkBox, disabled: disabled }, checkBox, { onClick: e => {
                                        e.stopPropagation();
                                        onItemClick === null || onItemClick === void 0 ? void 0 : onItemClick();
                                    } })) })), (0, jsx_runtime_1.jsx)("div", { className: question_answers_list_item_module_scss_1.default.contentCell, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: content }) })] }), (count === null || count === void 0 ? void 0 : count.percentage) || correct ? ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xsmall" }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { gapSize: "xxsmall", children: [correct ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppChip, { variant: "success", text: t('question.content.correctAnswer') })) : null, count.percentage ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppChip, { text: `${count.item} (${count.percentage}%)` })) : null] })] })) : null] }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xxsmall" }), count && last ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xxsmall" }), (0, jsx_runtime_1.jsx)("div", { className: (0, classnames_1.default)(question_answers_list_item_module_scss_1.default.table, question_answers_list_item_module_scss_1.default.summary), children: (0, jsx_runtime_1.jsxs)("div", { className: question_answers_list_item_module_scss_1.default.cellsContainer, children: [(0, jsx_runtime_1.jsx)("div", { className: question_answers_list_item_module_scss_1.default.contentCell, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('question.content.total'), size: "small" }) }), (0, jsx_runtime_1.jsx)("div", { className: question_answers_list_item_module_scss_1.default.rightCell, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: count.total, size: "small" }) })] }) })] })) : null] }));
};
exports.default = QuestionAnswersListItem;
//# sourceMappingURL=question-answers-list-item.js.map