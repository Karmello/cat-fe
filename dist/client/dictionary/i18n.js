"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const i18next_1 = __importDefault(require("i18next"));
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const common_1 = __importDefault(require("client/dictionary/common"));
const apiMsgs_1 = __importDefault(require("client/dictionary/apiMsgs"));
const apiValidationErrors_1 = __importDefault(require("client/dictionary/apiValidationErrors"));
const dict_1 = __importDefault(require("client/app/App/dict"));
const dict_2 = __importDefault(require("client/pages/RootPage/dict"));
const dict_3 = __importDefault(require("client/pages/AuthPage/dict"));
const dict_4 = __importDefault(require("client/pages/HomePage/dict"));
const dict_5 = __importDefault(require("client/pages/AboutPage/dict"));
const dict_6 = __importDefault(require("client/pages/BrowseQuestionsPage/dict"));
const dict_7 = __importDefault(require("client/pages/CreateQuestionPage/dict"));
const dict_8 = __importDefault(require("client/pages/ProfilePage/dict"));
const dict_9 = __importDefault(require("client/pages/SettingsPage/dict"));
const dict_10 = __importDefault(require("client/pages/RandomQuestionPage/dict"));
const dict_11 = __importDefault(require("client/components/Question/dict"));
const resources = {
    [utils_1.Lang.EN]: {
        translation: {
            common: common_1.default[utils_1.Lang.EN],
            apiMsgs: apiMsgs_1.default[utils_1.Lang.EN],
            apiValidationErrors: apiValidationErrors_1.default[utils_1.Lang.EN],
            app: dict_1.default[utils_1.Lang.EN],
            rootPage: dict_2.default[utils_1.Lang.EN],
            authPage: dict_3.default[utils_1.Lang.EN],
            homePage: dict_4.default[utils_1.Lang.EN],
            aboutPage: dict_5.default[utils_1.Lang.EN],
            browseQuestionsPage: dict_6.default[utils_1.Lang.EN],
            createQuestionPage: dict_7.default[utils_1.Lang.EN],
            profilePage: dict_8.default[utils_1.Lang.EN],
            settingsPage: dict_9.default[utils_1.Lang.EN],
            randomQuestionPage: dict_10.default[utils_1.Lang.EN],
            question: dict_11.default[utils_1.Lang.EN],
        },
    },
};
i18next_1.default.use(react_i18next_1.initReactI18next).init({
    resources,
    lng: utils_1.Lang.EN,
    interpolation: {
        escapeValue: false,
    },
});
exports.default = i18next_1.default;
//# sourceMappingURL=i18n.js.map