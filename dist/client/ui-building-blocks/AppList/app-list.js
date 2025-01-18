"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const __1 = require("..");
const app_list_module_scss_1 = __importDefault(require("./app-list.module.scss"));
const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
const AppList = ({ data = { count: 0, data: [] }, renderItem, title, isLoading, isFetching, noItemsMsg, pageSize, activePage, gridLayoutVariant = 'relaxed', onPageChange, }) => {
    var _a, _b;
    const { t } = (0, react_i18next_1.useTranslation)();
    const displayNavigation = onPageChange && activePage !== undefined;
    const displayNoItemsInfo = !isLoading && !isFetching && !data.data.length;
    const displayScrollTopBtn = pageSize !== undefined && ((_a = data === null || data === void 0 ? void 0 : data.data) === null || _a === void 0 ? void 0 : _a.length) >= pageSize / 2;
    const displayLoader = isLoading || (isFetching && !(data === null || data === void 0 ? void 0 : data.data.length));
    return ((0, jsx_runtime_1.jsx)("div", { "data-testid": "app-list", className: app_list_module_scss_1.default.appList, children: (0, jsx_runtime_1.jsxs)(__1.AppSegment, { headerProps: { text: title }, children: [displayNavigation && ((0, jsx_runtime_1.jsx)(__1.AppNavigation, { data: data, isDisabled: isLoading || isFetching, pageSize: pageSize, activePage: activePage, onPageChange: onPageChange })), (0, jsx_runtime_1.jsxs)(__1.AppLoader, { active: displayLoader, children: [(0, jsx_runtime_1.jsx)(__1.AppGridLayout, { variant: gridLayoutVariant, children: (_b = data.data) === null || _b === void 0 ? void 0 : _b.map(renderItem) }), displayNoItemsInfo && ((0, jsx_runtime_1.jsx)(__1.AppParagraph, { text: noItemsMsg || t('common.info.nothingToDisplay'), size: "medium", centered: true })), displayScrollTopBtn && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(__1.AppDivider, { size: "large" }), (0, jsx_runtime_1.jsx)(__1.AppButton, { variant: "outlined", iconName: "ANGLE_DOUBLE_UP", size: "small", position: "center", onClick: scrollToTop, dataTestId: "scroll-top-btn", "aria-label": "Scroll top button" })] }))] })] }) }));
};
exports.default = AppList;
//# sourceMappingURL=app-list.js.map