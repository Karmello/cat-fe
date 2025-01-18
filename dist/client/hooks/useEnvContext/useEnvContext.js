"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useEnvContext = exports.EnvContextProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const EnvContext = (0, react_1.createContext)({});
const EnvContextProvider = ({ children, awsBucketUrl, recaptchaSiteKey, donationPaymentLink, fullAccountPaymentLink, }) => {
    return ((0, jsx_runtime_1.jsx)(EnvContext.Provider, { value: {
            awsBucketUrl,
            recaptchaSiteKey,
            donationPaymentLink,
            fullAccountPaymentLink,
        }, children: children }));
};
exports.EnvContextProvider = EnvContextProvider;
const useEnvContext = () => {
    return (0, react_1.useContext)(EnvContext);
};
exports.useEnvContext = useEnvContext;
//# sourceMappingURL=useEnvContext.js.map