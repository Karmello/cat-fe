"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const hooks_1 = require("client/hooks");
const app_dimmer_module_scss_1 = __importDefault(require("./app-dimmer.module.scss"));
const AppDimmer = () => {
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { showAppDimmer, setShowAppDimmer } = (0, hooks_1.useAppContext)();
    (0, react_1.useEffect)(() => {
        setShowAppDimmer(false);
    }, [pathname, setShowAppDimmer]);
    if (!showAppDimmer) {
        return null;
    }
    return (0, jsx_runtime_1.jsx)("div", { className: app_dimmer_module_scss_1.default.appDimmer });
};
exports.default = AppDimmer;
//# sourceMappingURL=app-dimmer.js.map