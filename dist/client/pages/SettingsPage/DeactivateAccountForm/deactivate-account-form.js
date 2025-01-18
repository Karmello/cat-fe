"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_query_1 = require("@tanstack/react-query");
const react_i18next_1 = require("react-i18next");
const react_hook_form_1 = require("react-hook-form");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const semantic_imports_1 = require("client/semantic-imports");
const hooks_1 = require("client/hooks");
const delete_account_modal_1 = __importDefault(require("./DeleteAccountModal/delete-account-modal"));
const DeactivateAccounForm = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const queryClient = (0, react_query_1.useQueryClient)();
    const { toggleDeleteAccountModal } = (0, hooks_1.useModalDialogContext)();
    const { control, handleSubmit, formState: { isDirty, errors }, reset, } = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            deactivate: [],
        },
    });
    const onSubmit = handleSubmit(() => {
        toggleDeleteAccountModal(true);
    });
    const onClose = () => {
        if (!queryClient.isFetching() && !queryClient.isMutating()) {
            toggleDeleteAccountModal(false);
            reset();
        }
    };
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(delete_account_modal_1.default, { onClose: onClose }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { centered: true, maxWidth: "medium", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppMessageBox, { paragraphs: [t('settingsPage.deactivation.info')] }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { maxWidth: "xxsmall", centered: true, children: (0, jsx_runtime_1.jsxs)(semantic_imports_1.Form, { onSubmit: onSubmit, children: [(0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "deactivate", rules: {
                                        required: true,
                                    }, render: ({ field: { value: deactivate, onChange } }) => {
                                        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormCheckBox, { currentValues: deactivate, options: [{ value: 0, label: t('settingsPage.deactivation.label') }], onChange: onChange }));
                                    } }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "error", type: "submit", text: t('common.buttons.deactivate'), disabled: !isDirty || Boolean(errors === null || errors === void 0 ? void 0 : errors.deactivate), fullWidth: true })] }) })] })] }));
};
exports.default = DeactivateAccounForm;
//# sourceMappingURL=deactivate-account-form.js.map