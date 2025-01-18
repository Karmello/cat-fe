"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const SearchForm = ({ isLoading = false, onSubmitClick }) => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { setBrowseQuestionsPageState, browseQuestionsPageState, authUser } = (0, hooks_1.useAppContext)();
    const { user } = browseQuestionsPageState;
    const { control, handleSubmit, formState: { isDirty, isSubmitting }, setValue, setError, } = (0, react_hook_form_1.useFormContext)();
    const { isFetching: isFetchingCategories, data: categories } = (0, api_1.useGetQuestionCategories)({
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                setError('categories', {
                    message: t(`apiMsgs.${err.msg.code}`),
                });
            }
        },
    });
    const onSearchClearClick = () => {
        setValue('search', '', { shouldDirty: true });
    };
    const onClearClick = () => {
        setValue('categories', [], { shouldDirty: true });
        setValue('search', '', { shouldDirty: true });
    };
    const onUserFilterClear = () => {
        if (isLoading)
            return;
        setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { user: null, pageNo: 1 })));
    };
    return ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { onSubmit: handleSubmit(data => {
            return new Promise(resolve => {
                if (!isLoading) {
                    onSubmitClick(data);
                }
                else {
                    resolve(true);
                }
            });
        }), children: [user && user._id.toString() !== authUser._id.toString() && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppChip, { variant: "outlined", text: t('browseQuestionsPage.buttons.createdBy', {
                            username: user.username,
                        }), iconName: "CLOSE", onIconClick: onUserFilterClear, centered: true }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {})] })), (0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "categories", render: ({ field: { value, onChange } }) => {
                    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormAutoComplete, { label: t('browseQuestionsPage.fields.categories.label'), placeholder: t('browseQuestionsPage.fields.categories.placeholder'), value: value, options: categories ? categories[i18n.language.toLowerCase()] : [], disabled: isFetchingCategories, onChange: onChange, multiple: true }));
                } }), (0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "search", render: ({ field: { value, onChange } }) => {
                    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { value: value, onChange: onChange, label: t('browseQuestionsPage.fields.search.label'), placeholder: t('browseQuestionsPage.fields.search.placeholder'), maxLength: utils_1.QUESTION_SEARCH_MAX_LENGTH, onClearText: onSearchClearClick }));
                } }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { size: "small", fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", id: "search-form-submit-btn", text: t('common.buttons.search'), loading: isSubmitting }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", text: t('common.buttons.clear'), type: "reset", onClick: onClearClick, disabled: !isDirty || isLoading })] })] }));
};
exports.default = SearchForm;
//# sourceMappingURL=search-form.js.map