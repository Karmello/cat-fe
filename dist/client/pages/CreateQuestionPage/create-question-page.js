"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
const components_1 = require("client/components");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const services_1 = require("client/services");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const new_question_form_1 = __importDefault(require("./NewQuestionForm/new-question-form"));
const question_preview_1 = __importDefault(require("./QuestionPreview/question-preview"));
const helpers_1 = require("client/helpers");
const CreateQuestionPage = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const [activeView, setActiveView] = (0, react_1.useState)('FORM_1');
    const { navigateTo } = (0, hooks_1.usePage)();
    const { showQuestionModal, toggleNoAccessModal } = (0, hooks_1.useModalDialogContext)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const { data: createQuestionData, mutateAsync: createQuestion, isLoading: isCreatingQuestion, } = (0, api_1.useCreateQuestion)();
    const defaultValues = (0, services_1.getCreateQuestionInitialValues)(utils_1.QuestionType.SingleChoice);
    const form = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues,
    });
    const { reset, getValues, watch } = form;
    (0, react_1.useEffect)(() => {
        const subscription = watch(({ type }, { name }) => {
            if (name === 'type') {
                reset((0, services_1.getCreateQuestionInitialValues)(type), {
                    keepDefaultValues: true,
                });
            }
        });
        return () => subscription.unsubscribe();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const handleCreateQuestion = () => __awaiter(void 0, void 0, void 0, function* () {
        if ((0, services_1.isAccountFull)(accountStatus)) {
            const values = getValues();
            const payload = (0, services_1.createQuestionFormValuesToBody)(values);
            return createQuestion(payload)
                .then(data => {
                navigateTo({ path: '/create', query: { _id: data.question._id.toString() } });
                if (data === null || data === void 0 ? void 0 : data.msg) {
                    (0, services_1.displaySnackBar)(data.msg);
                }
                setActiveView('FORM_1');
                (0, helpers_1.fixScrollPosition)(false);
                reset();
            })
                .catch(err => {
                if (err === null || err === void 0 ? void 0 : err.msg) {
                    (0, services_1.displaySnackBar)(err.msg);
                }
                setActiveView('FORM_1');
                (0, helpers_1.fixScrollPosition)(false);
                reset();
            });
        }
        else {
            toggleNoAccessModal(true);
        }
    });
    const currentTheme = (0, services_1.getLocalLastUserConfig)().theme || utils_2.DEFAULT_THEME;
    return ((0, jsx_runtime_1.jsxs)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: [(0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { headerProps: {
                    text: activeView === 'PREVIEW'
                        ? t('createQuestionPage.headerPreview')
                        : t('createQuestionPage.header'),
                    iconProps: {
                        name: 'WRITE',
                    },
                }, maxWidth: "medium", centered: true, children: [activeView !== 'PREVIEW' && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppMessageBox, { paragraphs: t('createQuestionPage.messages', { returnObjects: true }), imgNode: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppImage, { src: (0, services_1.getAssetUrl)(`survey-create-${currentTheme}.png`), width: "75px", height: "75px", alt: "Create new question" }), size: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" })] })), activeView === 'PREVIEW' ? ((0, jsx_runtime_1.jsx)(question_preview_1.default, { isCreatingQuestion: isCreatingQuestion, setActiveView: setActiveView, onSubmit: handleCreateQuestion })) : ((0, jsx_runtime_1.jsx)(new_question_form_1.default, { isCreatingQuestion: isCreatingQuestion, activeView: activeView, setActiveView: setActiveView }))] }), (0, jsx_runtime_1.jsx)(components_1.QuestionModal, { question: createQuestionData === null || createQuestionData === void 0 ? void 0 : createQuestionData.question, open: showQuestionModal, loading: isCreatingQuestion })] })));
};
exports.default = CreateQuestionPage;
//# sourceMappingURL=create-question-page.js.map