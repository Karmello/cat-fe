"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
/* eslint-disable @typescript-eslint/no-extra-semi */
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const TypeSelect = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control } = (0, react_hook_form_1.useFormContext)();
    const options = (0, react_1.useMemo)(() => {
        return [
            {
                value: utils_1.QuestionType.SingleChoice,
                text: t('createQuestionPage.fields.type.options.singleChoice'),
            },
            {
                value: utils_1.QuestionType.MultiChoice,
                text: t('createQuestionPage.fields.type.options.multiChoice'),
            },
        ];
    }, [t]);
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "type", render: ({ field: { value, onChange } }) => {
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormSelect, { label: t('createQuestionPage.fields.type.label'), value: value, options: options, onChange: onChange }));
        } }));
};
exports.default = TypeSelect;
//# sourceMappingURL=type-select.js.map