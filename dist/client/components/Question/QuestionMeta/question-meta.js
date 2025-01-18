"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionMeta = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const components_1 = require("client/components");
const Question_1 = require("client/components/Question");
const question_meta_module_scss_1 = __importDefault(require("./question-meta.module.scss"));
const QuestionMeta = ({ question, questionsData }) => {
    var _a;
    const { authUser } = (0, hooks_1.useAppContext)();
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const onAvatarClick = () => {
        window.open('/profile?_id=' + question.creatorId, '_blank');
    };
    return ((0, jsx_runtime_1.jsx)("div", { className: question_meta_module_scss_1.default.questionMeta, children: (0, jsx_runtime_1.jsxs)("div", { className: question_meta_module_scss_1.default.flex, children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(Question_1.QuestionMetaChips, { question: question }), question && question._id ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xxsmall" }), (0, jsx_runtime_1.jsx)(Question_1.QuestionMetaText, { question: question, questionsData: questionsData }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(Question_1.QuestionMetaBtns, { question: question })] })) : null] }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(components_1.UserAvatar, { userId: (_a = question === null || question === void 0 ? void 0 : question.creatorId) === null || _a === void 0 ? void 0 : _a.toString(), onClick: accountStatus !== utils_1.AccountStatus.UNKNOWN && onAvatarClick }) })] }) }));
};
exports.QuestionMeta = QuestionMeta;
//# sourceMappingURL=question-meta.js.map