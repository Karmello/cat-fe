"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const fs_1 = __importDefault(require("fs"));
const server_1 = __importDefault(require("react-dom/server"));
const history_1 = require("history");
const server_2 = require("react-router-dom/server");
const app_1 = __importDefault(require("client/app/App/app"));
const hooks_1 = require("client/hooks");
exports.default = (req, res) => {
    const { location } = (0, history_1.createMemoryHistory)();
    const env = {
        AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
        RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY,
        DONATION_PAYMENT_LINK: process.env.DONATION_PAYMENT_LINK,
        FULL_ACCOUNT_PAYMENT_LINK: process.env.FULL_ACCOUNT_PAYMENT_LINK,
    };
    const app = server_1.default.renderToString((0, jsx_runtime_1.jsx)(server_2.StaticRouter, { location: location, children: (0, jsx_runtime_1.jsx)(hooks_1.EnvContextProvider, { awsBucketUrl: env.AWS_BUCKET_URL, recaptchaSiteKey: env.RECAPTCHA_SITE_KEY, donationPaymentLink: env.DONATION_PAYMENT_LINK, fullAccountPaymentLink: env.FULL_ACCOUNT_PAYMENT_LINK, children: (0, jsx_runtime_1.jsx)(hooks_1.AppContextProvider, { children: (0, jsx_runtime_1.jsx)(hooks_1.ModalDialogContextProvider, { children: (0, jsx_runtime_1.jsx)(app_1.default, {}) }) }) }) }));
    fs_1.default.readFile('build/client/index.html', 'utf8', (err, file) => {
        if (!err && file) {
            res.send(file.replace('<div id="root"></div>', `
            <div id="root">${app}</div>
            <div id="env" style="display:none">
              ${encodeURIComponent(JSON.stringify(env))}
            </div>
          `));
        }
        else {
            return res.status(404).end(JSON.stringify(err));
        }
    });
};
//# sourceMappingURL=RootController.js.map