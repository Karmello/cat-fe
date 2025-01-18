"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const NumOfOptionsSlider = ({ step, min, max }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, watch, resetField } = (0, react_hook_form_1.useFormContext)();
    (0, react_1.useEffect)(() => {
        const subscription = watch(({ numOfOptions }, { name }) => {
            if (name === 'numOfOptions') {
                for (let n = numOfOptions + 1; n <= utils_1.MAX_NUM_OF_QUESTION_OPTIONS; n++) {
                    resetField(`options.${n}`);
                }
                resetField('correctOptions');
            }
        });
        return () => subscription.unsubscribe();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "numOfOptions", render: ({ field: { value, onChange } }) => {
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormSlider, { value: value, onChange: onChange, label: `${t('createQuestionPage.fields.numOfOptions')} (${value})`, min: min, max: max, step: step }));
        } }));
};
exports.default = NumOfOptionsSlider;
//# sourceMappingURL=num-of-options-slider.js.map