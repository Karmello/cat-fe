"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBrowseQuestionsFormConfig = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const components_1 = require("client/components");
const api_1 = require("client/api");
const utils_2 = require("client/utils");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const search_form_1 = __importDefault(require("./SearchForm/search-form"));
const getBrowseQuestionsFormConfig = (t) => [
    {
        filter: utils_1.Filter.NotAnswered,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[utils_1.Filter.NotAnswered],
    },
    {
        filter: utils_1.Filter.Answered,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[utils_1.Filter.Answered],
    },
    {
        filter: utils_1.Filter.Created,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[utils_1.Filter.Created],
    },
    {
        filter: utils_1.Filter.Followed,
        label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[utils_1.Filter.Followed],
    },
    {
        filter: utils_1.Filter.All,
        label: '',
        icon: null,
    },
];
exports.getBrowseQuestionsFormConfig = getBrowseQuestionsFormConfig;
const BrowseQuestionsPage = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { setBrowseQuestionsPageState, browseQuestionsPageState, authUser } = (0, hooks_1.useAppContext)();
    const { tabKey, user, categories, search, pageNo } = browseQuestionsPageState;
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const { showQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const form = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            categories: [],
            search: '',
        },
    });
    (0, react_1.useEffect)(() => {
        form.reset({ categories, search }, { keepDefaultValues: true });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const { data, refetch, isLoading, isFetching } = (0, api_1.useGetQuestions)({
        showQuestionModal,
        params: {
            filter: tabKey,
            user,
            categories,
            search,
            pageNo,
        },
        onSuccess: data => {
            var _a;
            form.reset({ categories, search }, { keepDefaultValues: true });
            if (!((_a = data === null || data === void 0 ? void 0 : data.data) === null || _a === void 0 ? void 0 : _a.length)) {
                setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { pageNo: 1 })));
            }
        },
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    const onSubmitClick = data => {
        if (data.search !== search || data.categories.toString() !== categories.toString()) {
            setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { categories: data.categories, search: data.search })));
        }
        else {
            refetch();
        }
    };
    const formConfig = (0, react_1.useMemo)(() => {
        return (0, exports.getBrowseQuestionsFormConfig)(t);
    }, [t]);
    const currentTheme = (0, services_1.getLocalLastUserConfig)().theme || utils_2.DEFAULT_THEME;
    const showMenu = (0, services_1.isAccountFull)(accountStatus) &&
        tabKey !== utils_1.Filter.All &&
        (!user || user._id.toString() === authUser._id.toString());
    const visibleMenuItems = formConfig.filter(({ label }) => label);
    let menuItems = [];
    if (showMenu) {
        menuItems = visibleMenuItems.map(({ label }) => ({
            label,
            disabled: !showMenu,
            onClick: i => {
                if (!isFetching) {
                    setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { tabKey: visibleMenuItems[i].filter, pageNo: 1 })));
                    return true;
                }
                else {
                    return false;
                }
            },
        }));
    }
    return ((0, jsx_runtime_1.jsxs)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: [(0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { headerProps: {
                    text: t('browseQuestionsPage.header'),
                    iconProps: {
                        name: 'SEARCH',
                    },
                }, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppMessageBox, { paragraphs: t('browseQuestionsPage.messages', { returnObjects: true }), imgNode: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppImage, { src: (0, services_1.getAssetUrl)(`survey-browse-${currentTheme}.png`), width: "75px", height: "75px" }), size: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFluidMenu, { menuItems: menuItems, defaultItemIndex: visibleMenuItems.findIndex(item => item.filter === tabKey), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { centered: true, maxWidth: "medium", marginBottom: false, children: (0, jsx_runtime_1.jsx)(search_form_1.default, { isLoading: isFetching, onSubmitClick: onSubmitClick }) }) })] }), (0, jsx_runtime_1.jsx)(components_1.QuestionsList, { questionsData: data, title: t('browseQuestionsPage.list.total', { count: (data === null || data === void 0 ? void 0 : data.count) || 0 }), isLoading: isLoading, isFetching: isFetching, pageSize: utils_1.READ_QUESTIONS_MAX, activePage: pageNo })] })));
};
exports.default = BrowseQuestionsPage;
//# sourceMappingURL=browse-questions-page.js.map