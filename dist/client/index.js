"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
require("regenerator-runtime/runtime.js");
const client_1 = require("react-dom/client");
const react_router_dom_1 = require("react-router-dom");
const app_1 = __importDefault(require("client/app/App/app"));
const hooks_1 = require("client/hooks");
require("./dictionary/i18n");
require("semantic-ui-css/semantic.min.css");
require("react-semantic-ui-datepickers/dist/react-semantic-ui-datepickers.css");
require("react-toastify/dist/ReactToastify.css");
require("rsuite/Slider/styles/index.less");
require("./styles/index.scss");
let env = {
    AWS_BUCKET_URL: '',
    RECAPTCHA_SITE_KEY: '',
    DONATION_PAYMENT_LINK: '',
    FULL_ACCOUNT_PAYMENT_LINK: '',
};
const envElement = document.getElementById('env');
if (envElement) {
    env = JSON.parse(decodeURIComponent(envElement.innerHTML));
}
const Node = () => ((0, jsx_runtime_1.jsx)(react_router_dom_1.BrowserRouter, { children: (0, jsx_runtime_1.jsx)(hooks_1.EnvContextProvider, { awsBucketUrl: env.AWS_BUCKET_URL || process.env.AWS_BUCKET_URL, recaptchaSiteKey: env.RECAPTCHA_SITE_KEY || process.env.RECAPTCHA_SITE_KEY, donationPaymentLink: env.DONATION_PAYMENT_LINK || process.env.DONATION_PAYMENT_LINK, fullAccountPaymentLink: env.FULL_ACCOUNT_PAYMENT_LINK || process.env.FULL_ACCOUNT_PAYMENT_LINK, children: (0, jsx_runtime_1.jsx)(hooks_1.AppContextProvider, { children: (0, jsx_runtime_1.jsx)(hooks_1.ModalDialogContextProvider, { children: (0, jsx_runtime_1.jsx)(app_1.default, {}) }) }) }) }));
const container = document.getElementById('root');
if (process.env.NODE_ENV === 'production') {
    (0, client_1.hydrateRoot)(container, (0, jsx_runtime_1.jsx)(Node, {}));
}
else {
    const root = (0, client_1.createRoot)(container);
    root.render((0, jsx_runtime_1.jsx)(Node, {}));
}
//# sourceMappingURL=index.js.map