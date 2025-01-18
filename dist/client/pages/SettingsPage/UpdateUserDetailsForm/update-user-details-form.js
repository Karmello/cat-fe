"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const UpdateUserDetailsForm = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { authUser, setAuthUser } = (0, hooks_1.useAppContext)();
    const { email, username, dateOfBirth, country, sex } = authUser;
    const [apiErrors, setApiErrors] = (0, react_1.useState)(null);
    const form = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            email,
            username,
            dateOfBirth,
            country,
            sex,
        },
    });
    const { handleSubmit, formState: { isDirty }, reset, } = form;
    const { mutateAsync: updateUser, isLoading: isUpdatingUser } = (0, api_1.useUpdateUser)({
        onSuccess: data => {
            var _a;
            setAuthUser(data.user);
            if (((_a = data === null || data === void 0 ? void 0 : data.msg) === null || _a === void 0 ? void 0 : _a.code) === utils_1.AppMsgCode.UserDetailsUpdated) {
                (0, services_1.displaySnackBar)(data.msg);
            }
            const { email, username, dateOfBirth, country, sex } = data.user;
            reset({ email, username, dateOfBirth, country, sex });
        },
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.valErr) {
                setApiErrors((0, services_1.parseApiErrors)(err.valErr));
            }
        },
    });
    const onResetClick = e => {
        e.preventDefault();
        reset();
        setApiErrors(null);
    };
    const onSubmit = handleSubmit((data) => __awaiter(void 0, void 0, void 0, function* () {
        return updateUser(Object.assign(Object.assign({}, data), { dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0] })).catch(() => null);
    }));
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { centered: true, maxWidth: "small", children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { onSubmit: onSubmit, children: [(0, jsx_runtime_1.jsx)(components_1.NewEmailInput, { isLoading: isUpdatingUser, apiErrors: apiErrors }), (0, jsx_runtime_1.jsx)(components_1.NewUsernameInput, { isLoading: isUpdatingUser, apiErrors: apiErrors }), (0, jsx_runtime_1.jsx)(components_1.DateOfBirthPicker, { isLoading: isUpdatingUser }), (0, jsx_runtime_1.jsx)(components_1.CountryAutocomplete, { isLoading: isUpdatingUser }), (0, jsx_runtime_1.jsx)(components_1.SexCheckbox, { isLoading: isUpdatingUser }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: t('common.buttons.save'), loading: isUpdatingUser, disabled: !isDirty, type: "submit" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", text: t('common.buttons.reset'), disabled: isUpdatingUser || !isDirty, onClick: onResetClick })] })] }) }) })));
};
exports.default = UpdateUserDetailsForm;
//# sourceMappingURL=update-user-details-form.js.map