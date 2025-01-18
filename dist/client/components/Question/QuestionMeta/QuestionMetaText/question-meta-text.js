"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionMetaText = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const QuestionMetaText = ({ question, questionsData }) => {
    var _a;
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const submittedTimes = (question === null || question === void 0 ? void 0 : question.submittedTimes) ||
        ((_a = questionsData === null || questionsData === void 0 ? void 0 : questionsData.data.find(q => q._id.toString() === (question === null || question === void 0 ? void 0 : question._id.toString()))) === null || _a === void 0 ? void 0 : _a.submittedTimes);
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('question.info.creationTimePassed', {
                    timePassed: (0, services_1.humanizeFromToNow)(question === null || question === void 0 ? void 0 : question.createdAt, i18n.language),
                }) +
                    ' ' +
                    t('question.info.creationDateTime', {
                        dateTime: (0, services_1.formatTimestamp)(question === null || question === void 0 ? void 0 : question.createdAt, i18n.language),
                    }), size: "small", color: "secondary" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: submittedTimes !== undefined
                    ? t('question.info.submittedTimes', { count: submittedTimes })
                    : '...', size: "small", color: "secondary" })] }));
};
exports.QuestionMetaText = QuestionMetaText;
//# sourceMappingURL=question-meta-text.js.map