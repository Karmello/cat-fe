"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const app_paragraph_1 = __importDefault(require("../AppParagraph/app-paragraph"));
const Mark = ({ n, value, values }) => {
    const isSelected = (values === null || values === void 0 ? void 0 : values.includes(n)) || value === n;
    const singleDigit = n < 10;
    return ((0, jsx_runtime_1.jsx)("div", { style: {
            position: 'relative',
            left: singleDigit ? '-2.5px' : '-4.5px',
            fontSize: '19px',
            fontWeight: isSelected ? 'bold' : 'normal',
        }, children: (0, jsx_runtime_1.jsx)(app_paragraph_1.default, { text: singleDigit ? ' ' + n : n.toString(), size: "small" }) }));
};
exports.default = Mark;
//# sourceMappingURL=mark.js.map