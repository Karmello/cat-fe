"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const qs_1 = __importDefault(require("qs"));
const utils_1 = require("client/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const button_preview_1 = __importDefault(require("./ButtonPreview/button-preview"));
const chip_preview_1 = __importDefault(require("./ChipPreview/chip-preview"));
const icons_preview_1 = __importDefault(require("./IconsPreview/icons-preview"));
const header_preview_1 = __importDefault(require("./HeaderPreview/header-preview"));
const paragraph_preview_1 = __importDefault(require("./ParagraphPreview/paragraph-preview"));
const group_preview_1 = __importDefault(require("./GroupPreview/group-preview"));
const form_preview_1 = __importDefault(require("./FormPreview/form-preview"));
const loader_preview_1 = __importDefault(require("./LoaderPreview/loader-preview"));
const message_box_preview_1 = __importDefault(require("./MessageBoxPreview/message-box-preview"));
const app_ui_preview_module_scss_1 = __importDefault(require("./app-ui-preview.module.scss"));
const TABS = [
    'button',
    'chip',
    'icons',
    'header',
    'paragraph',
    'group',
    'form',
    'loader',
    'messageBox',
];
const AppUiPreview = () => {
    const { search } = (0, react_router_dom_1.useLocation)();
    const push = (0, react_router_dom_1.useNavigate)();
    (0, react_1.useLayoutEffect)(() => {
        document.title = 'CAT [UI Building Blocks]';
    }, []);
    const queryParams = qs_1.default.parse(search.slice(1));
    let themeParam = queryParams.theme;
    let tabParam = queryParams.tab;
    if (![utils_1.Theme.light, utils_1.Theme.dark].includes(themeParam)) {
        themeParam = utils_1.DEFAULT_THEME;
    }
    if (!TABS.includes(tabParam)) {
        tabParam = TABS[0];
    }
    const [theme, setTheme] = (0, react_1.useState)(themeParam);
    const [tab, setTab] = (0, react_1.useState)(tabParam);
    const onTabChange = (i) => {
        setTab(TABS[i]);
        return true;
    };
    const onThemeChange = ({ target: { value } }) => {
        setTheme(value);
    };
    const menuItems = TABS.map(t => ({
        label: t[0].toUpperCase() + t.slice(1),
        onClick: onTabChange,
    }));
    (0, react_1.useEffect)(() => {
        const html = document.querySelector('html');
        html.dataset.theme = theme;
        push(`/ui?theme=${theme}&tab=${tab}`);
    }, [push, theme, tab]);
    return ((0, jsx_runtime_1.jsxs)("div", { className: app_ui_preview_module_scss_1.default.appUiPreview, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { headerProps: {
                    text: 'UI Building Blocks',
                    iconProps: {
                        name: 'SETTING',
                    },
                    size: 'large',
                    marginBottom: 'small',
                }, maxWidth: "large", centered: true, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: "UI wrapper components around Semantic UI React to create a bridge between application components and external UI framework and thus keep all UI logic in a separated place.", marginBottom: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormSelect, { label: "Theme", value: theme, options: [
                            { value: utils_1.Theme.light, text: 'Light' },
                            { value: utils_1.Theme.dark, text: 'Dark' },
                        ], onChange: onThemeChange, position: "right" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppFluidMenu, { menuItems: menuItems, defaultItemIndex: TABS.indexOf(tab), children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(button_preview_1.default, {}) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(chip_preview_1.default, {}) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(icons_preview_1.default, {}) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(header_preview_1.default, { theme: theme }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(paragraph_preview_1.default, { theme: theme }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(group_preview_1.default, {}) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(form_preview_1.default, {}) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(loader_preview_1.default, {}) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(message_box_preview_1.default, {}) })] })] })] }));
};
exports.default = AppUiPreview;
//# sourceMappingURL=app-ui-preview.js.map