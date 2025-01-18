"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const react_hook_form_1 = require("react-hook-form");
const values_1 = __importDefault(require("lodash/values"));
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const hooks_1 = require("client/hooks");
const helpers_1 = require("client/helpers");
const QuestionPreview = ({ isCreatingQuestion, setActiveView, onSubmit }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const { getValues } = (0, react_hook_form_1.useFormContext)();
    const { type, category, text, options, correctOptions } = getValues();
    const question = {
        type,
        creatorId: authUser === null || authUser === void 0 ? void 0 : authUser._id,
        createdAt: Date.now(),
        category,
        text,
        options: (0, values_1.default)(options).filter(o => o),
        correctOptions,
    };
    const onBackClick = () => {
        setActiveView('FORM_2');
        (0, helpers_1.fixScrollPosition)(false);
    };
    const onCreateClick = () => {
        return onSubmit();
    };
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(components_1.Question, { question: question, previewMode: true }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { size: "small", fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", type: "reset", text: t('common.buttons.back'), textPosition: "left", iconName: "CHEVRON_LEFT", onClick: onBackClick, position: "center" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", loading: isCreatingQuestion, text: t('common.buttons.create'), onClick: onCreateClick })] })] }));
};
exports.default = QuestionPreview;
//# sourceMappingURL=question-preview.js.map