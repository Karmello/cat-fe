"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
/* eslint-disable @typescript-eslint/no-extra-semi */
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const AppSettingsForm = () => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const localUserConfig = (0, services_1.getLocalUserConfig)(authUser._id.toString());
    const { control, handleSubmit, reset, formState: { isDirty }, } = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            theme: ((localUserConfig === null || localUserConfig === void 0 ? void 0 : localUserConfig.theme) || utils_2.DEFAULT_THEME),
            lang: (localUserConfig === null || localUserConfig === void 0 ? void 0 : localUserConfig.lang) || utils_2.DEFAULT_LANG,
        },
    });
    const onResetClick = () => {
        reset();
    };
    const themeOptions = (0, react_1.useMemo)(() => {
        return [
            {
                text: t('settingsPage.appSettings.fields.theme.options.light'),
                value: 'light',
            },
            {
                text: t('settingsPage.appSettings.fields.theme.options.dark'),
                value: 'dark',
            },
        ];
    }, [t]);
    const langOptions = (0, react_1.useMemo)(() => {
        return [
            {
                text: t('settingsPage.appSettings.fields.lang.options.en'),
                value: utils_1.Lang.EN,
            },
            {
                text: t('settingsPage.appSettings.fields.lang.options.pl'),
                value: utils_1.Lang.PL,
            },
        ];
    }, [t]);
    const onSubmit = handleSubmit(({ theme, lang }) => {
        reset({
            theme,
            lang,
        });
        const html = document.querySelector('html');
        html.dataset.theme = theme;
        i18n.changeLanguage(lang);
        (0, services_1.setLocalUserConfig)(authUser._id.toString(), lang, theme);
    });
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { maxWidth: "small", centered: true, children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { onSubmit: onSubmit, children: [(0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "lang", render: ({ field: { value, onChange } }) => {
                        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormSelect, { label: t('settingsPage.appSettings.fields.lang.label'), value: value, options: langOptions, onChange: onChange, disabled: true }));
                    } }), (0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "theme", render: ({ field: { value, onChange } }) => {
                        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormSelect, { label: t('settingsPage.appSettings.fields.theme.label'), value: value, options: themeOptions, onChange: onChange }));
                    } }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: t('common.buttons.save'), type: "submit", disabled: !isDirty }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", text: t('common.buttons.reset'), disabled: !isDirty, onClick: onResetClick })] })] }) }));
};
exports.default = AppSettingsForm;
//# sourceMappingURL=app-settings-form.js.map