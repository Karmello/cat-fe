"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionMetaChips = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const api_1 = require("client/api");
const question_meta_chips_module_scss_1 = __importDefault(require("./question-meta-chips.module.scss"));
const QuestionMetaChips = ({ question }) => {
    const { i18n, t } = (0, react_i18next_1.useTranslation)();
    const { data: questionCategories } = (0, api_1.useGetQuestionCategories)({});
    return ((0, jsx_runtime_1.jsx)("div", { className: question_meta_chips_module_scss_1.default.questionMetaChips, children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { gapSize: "xxsmall", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppChip, { variant: "info", text: t('question.type', { returnObjects: true })[question.type] }, question.type), question.category && questionCategories ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppChip, { variant: "success", text: questionCategories[i18n.language.toLowerCase()].find(c => c.key === question.category).text }, question.category)) : null] }) }));
};
exports.QuestionMetaChips = QuestionMetaChips;
//# sourceMappingURL=question-meta-chips.js.map