"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WithRouter = exports.WithFormProvider = exports.WithQueryClientProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_query_1 = require("@tanstack/react-query");
const react_router_1 = require("react-router");
const WithQueryClientProvider = ({ children }) => {
    const queryClient = new react_query_1.QueryClient();
    return (0, jsx_runtime_1.jsx)(react_query_1.QueryClientProvider, { client: queryClient, children: children });
};
exports.WithQueryClientProvider = WithQueryClientProvider;
const WithFormProvider = ({ children }) => {
    const form = (0, react_hook_form_1.useForm)();
    return (0, jsx_runtime_1.jsx)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: children }));
};
exports.WithFormProvider = WithFormProvider;
const WithRouter = ({ children }) => {
    return (0, jsx_runtime_1.jsx)(react_router_1.MemoryRouter, { children: children });
};
exports.WithRouter = WithRouter;
//# sourceMappingURL=testing.js.map