"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const Slider_1 = __importDefault(require("rsuite/cjs/Slider/Slider"));
const RangeSlider_1 = __importDefault(require("rsuite/cjs/RangeSlider/RangeSlider"));
const app_paragraph_1 = __importDefault(require("../AppParagraph/app-paragraph"));
const mark_1 = __importDefault(require("./mark"));
const app_form_slider_module_scss_1 = __importDefault(require("./app-form-slider.module.scss"));
const AppFormSlider = (props) => {
    const { value, onChange, label, min, max, step, disabled = false, rangeMode = false, } = props;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(app_paragraph_1.default, { text: label, size: "small", marginBottom: "small" }), (0, jsx_runtime_1.jsx)("div", { className: app_form_slider_module_scss_1.default.sliderContainer, children: rangeMode ? ((0, jsx_runtime_1.jsx)(RangeSlider_1.default, { graduated: true, tooltip: false, renderMark: n => (0, jsx_runtime_1.jsx)(mark_1.default, { n: n, values: value }), step: 1, min: min, max: max, value: [value[0], value[1]], onChange: onChange, disabled: disabled, progress: true, constraint: ([start, end]) => start < end && end > start })) : ((0, jsx_runtime_1.jsx)(Slider_1.default, { graduated: true, tooltip: false, renderMark: n => (0, jsx_runtime_1.jsx)(mark_1.default, { n: n, value: value }), step: step, min: min, max: max, value: value, onChange: onChange, disabled: disabled })) })] }));
};
exports.default = AppFormSlider;
//# sourceMappingURL=app-form-slider.js.map