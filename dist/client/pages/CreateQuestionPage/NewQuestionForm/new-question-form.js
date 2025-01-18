"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const react_hook_form_1 = require("react-hook-form");
const isEmpty_1 = __importDefault(require("lodash/isEmpty"));
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const helpers_1 = require("client/helpers");
const type_select_1 = __importDefault(require("./fields/type-select"));
const text_input_1 = __importDefault(require("./fields/text-input"));
const category_autocomplete_1 = __importDefault(require("./fields/category-autocomplete"));
const num_of_options_slider_1 = __importDefault(require("./fields/num-of-options-slider"));
const option_inputs_1 = __importDefault(require("./fields/option-inputs"));
const correct_options_autocomplete_1 = __importDefault(require("./fields/correct-options-autocomplete"));
const NewQuestionForm = ({ isCreatingQuestion, activeView, setActiveView }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { handleSubmit, reset, formState: { isDirty, errors }, } = (0, react_hook_form_1.useFormContext)();
    const onResetBtnClick = e => {
        e.preventDefault();
        reset();
    };
    const onNextClick = () => {
        handleSubmit(() => {
            setActiveView('FORM_2');
            (0, helpers_1.fixScrollPosition)(false);
        })();
    };
    const onPreviewClick = () => {
        handleSubmit(() => {
            setActiveView('PREVIEW');
            (0, helpers_1.fixScrollPosition)(false);
        })();
    };
    const onBackClick = () => {
        setActiveView('FORM_1');
        (0, helpers_1.fixScrollPosition)(false);
    };
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [activeView === 'FORM_1' && ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { children: [(0, jsx_runtime_1.jsx)(text_input_1.default, { isLoading: isCreatingQuestion }), (0, jsx_runtime_1.jsx)(type_select_1.default, {}), (0, jsx_runtime_1.jsx)(category_autocomplete_1.default, { isLoading: isCreatingQuestion }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { size: "small", fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", iconName: "ARROW_RIGHT", iconPosition: "right", text: t('common.buttons.next'), textPosition: "right", position: "center", onClick: onNextClick }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", type: "reset", text: t('common.buttons.reset'), onClick: onResetBtnClick, disabled: isCreatingQuestion || !(isDirty || !(0, isEmpty_1.default)(errors)) })] })] }) })), activeView === 'FORM_2' && ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { children: [(0, jsx_runtime_1.jsx)(num_of_options_slider_1.default, { step: 1, min: 2, max: utils_1.MAX_NUM_OF_QUESTION_OPTIONS }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "medium" }), (0, jsx_runtime_1.jsx)(option_inputs_1.default, { isLoading: isCreatingQuestion, defaultValue: 2 }), (0, jsx_runtime_1.jsx)(correct_options_autocomplete_1.default, { isLoading: isCreatingQuestion }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { size: "small", fullWidth: "mobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", type: "reset", text: t('common.buttons.back'), textPosition: "left", iconName: "CHEVRON_LEFT", fullWidth: true, onClick: onBackClick }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", text: t('common.buttons.preview'), textPosition: "right", onClick: onPreviewClick, iconName: "CHEVRON_RIGHT", iconPosition: "right", disabled: isCreatingQuestion })] })] }))] }));
};
exports.default = NewQuestionForm;
//# sourceMappingURL=new-question-form.js.map