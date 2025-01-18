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
exports.QuestionSubmitForm = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* eslint-disable indent */
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const react_hook_form_1 = require("react-hook-form");
const values_1 = __importDefault(require("lodash/values"));
const times_1 = __importDefault(require("lodash/times"));
const utils_1 = require("cat-shared/utils");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const hooks_1 = require("client/hooks");
const api_1 = require("client/api");
const services_1 = require("client/services");
const question_answers_list_item_1 = __importDefault(require("../QuestionAnswersListItem/question-answers-list-item"));
const QuestionSubmitForm = ({ question, isLoading = false, previewMode, onSubmitSuccess = null, }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const { toggleNoAccessModal, toggleQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const { mutateAsync: createAnswer } = (0, api_1.useCreateAnswer)();
    const { control, handleSubmit, formState: { isDirty, isValid }, reset, watch, } = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            votes: {},
        },
    });
    (0, react_1.useEffect)(() => {
        const values = (0, services_1.getSubmitQuestionInitialValues)(question);
        reset(values);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [question._id]);
    // onSubmit handler
    const onSubmit = (formValues, reset) => __awaiter(void 0, void 0, void 0, function* () {
        if (isLoading)
            return;
        if ((0, services_1.isAccountConfirmed)((0, services_1.getAccountStatus)(authUser))) {
            if (!(0, values_1.default)(formValues.votes).some(selected => selected))
                return;
            const onSuccess = () => {
                reset();
                onSubmitSuccess === null || onSubmitSuccess === void 0 ? void 0 : onSubmitSuccess();
            };
            const onError = err => {
                if (err === null || err === void 0 ? void 0 : err.msg) {
                    toggleQuestionModal(false);
                    (0, services_1.displaySnackBar)(err.msg);
                }
            };
            return createAnswer({ questionId: question._id.toString(), formValues })
                .then(onSuccess)
                .catch(onError);
        }
        else {
            toggleNoAccessModal(true);
        }
    });
    const onResetClick = () => {
        reset();
    };
    const { type, options } = question;
    const votes = watch('votes');
    const selectedAnswersCount = (0, values_1.default)(votes).filter(selected => selected).length;
    const isSubmitBtnDisabled = !isLoading && (!isValid || !isDirty || selectedAnswersCount === 0);
    const isResetBtnDisabled = isLoading || !isValid || !isDirty;
    return ((0, jsx_runtime_1.jsxs)(semantic_imports_1.Form, { onSubmit: handleSubmit(data => {
            return onSubmit(data, reset);
        }), children: [(0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "votes", rules: {
                    required: t('common.validation.required'),
                }, render: ({ field: { value: votes, onChange } }) => {
                    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: options.map((answer, i) => {
                            var _a;
                            const onClick = () => {
                                // selecting not selected
                                if (!votes[i]) {
                                    if (type === utils_1.QuestionType.SingleChoice) {
                                        (0, times_1.default)(question.options.length, i => {
                                            votes[i] = false;
                                        });
                                    }
                                    votes[i] = true;
                                    // deselecting
                                }
                                else {
                                    votes[i] = false;
                                }
                                onChange({ target: { value: votes } });
                            };
                            return ((0, jsx_runtime_1.jsx)(question_answers_list_item_1.default, { last: i === options.length - 1, disabled: isLoading, marked: Boolean(votes[i]), editMode: true, highlightOnHover: true, content: answer, checkBox: {
                                    value: i,
                                    checked: Boolean(votes[i]),
                                }, onClick: onClick }, ((_a = question._id) === null || _a === void 0 ? void 0 : _a.toString()) + '_' + i));
                        }) }));
                } }), !previewMode && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { fullWidth: "mobile", position: "center", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: t('common.buttons.submit'), disabled: isSubmitBtnDisabled, loading: isLoading, type: "submit" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", text: t('common.buttons.reset'), disabled: isResetBtnDisabled, onClick: onResetClick, type: "reset", id: "submit-form-reset-btn" })] }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" })] }))] }));
};
exports.QuestionSubmitForm = QuestionSubmitForm;
//# sourceMappingURL=question-submit-form.js.map