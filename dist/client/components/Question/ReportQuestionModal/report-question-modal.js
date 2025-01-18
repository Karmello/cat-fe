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
const react_query_1 = require("@tanstack/react-query");
const react_i18next_1 = require("react-i18next");
const values_1 = __importDefault(require("lodash/values"));
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const ReportQuestionModal = ({ questionId }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const queryClient = (0, react_query_1.useQueryClient)();
    const { showReportQuestionModal, toggleReportQuestionModal, toggleQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const { control, handleSubmit, formState: { errors, isDirty }, reset, } = (0, react_hook_form_1.useForm)({
        defaultValues: {
            reasons: [],
        },
    });
    const { mutateAsync: createReport, isLoading: isCreatingReport } = (0, api_1.useCreateReport)();
    (0, react_1.useEffect)(() => {
        if (!showReportQuestionModal) {
            reset();
        }
    }, [showReportQuestionModal, reset]);
    const onClose = () => {
        if (!queryClient.isFetching() && !queryClient.isMutating()) {
            toggleReportQuestionModal(false);
        }
    };
    const onReportClick = handleSubmit((_a) => __awaiter(void 0, [_a], void 0, function* ({ reasons }) {
        return createReport({
            questionId,
            reasons: reasons.map(i => reportReasonKeys[i]),
        })
            .then(data => {
            toggleReportQuestionModal(false);
            if (data === null || data === void 0 ? void 0 : data.msg) {
                (0, services_1.displaySnackBar)(data.msg);
            }
        })
            .catch(err => {
            toggleReportQuestionModal(false);
            toggleQuestionModal(false);
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        });
    }));
    if (!showReportQuestionModal)
        return null;
    const reportReasonKeys = (0, values_1.default)(utils_1.ReportReason);
    const options = reportReasonKeys.map((k, i) => ({
        value: i,
        label: t('app.modals.reportQuestion.reasons', {
            returnObjects: true,
        })[k],
    }));
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppModalDialog, { size: "tiny", open: showReportQuestionModal, Header: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('app.modals.reportQuestion.header'), iconProps: { name: 'BUG' }, dividing: true, dividerProps: { size: 'xsmall' } }), Content: (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('app.modals.reportQuestion.description') }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(semantic_imports_1.Form, { children: (0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "reasons", rules: {
                            required: true,
                        }, render: ({ field: { value: reasons, onChange } }) => {
                            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormCheckBox, { currentValues: reasons, options: options, onChange: newCurrentValues => {
                                    onChange({ target: { value: newCurrentValues } });
                                }, disabled: isCreatingReport }));
                        } }) })] }), Actions: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { position: "center", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "error", size: "small", text: t('common.buttons.report'), loading: isCreatingReport, disabled: Boolean(errors.reasons) || !isDirty, onClick: onReportClick, type: "submit" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", size: "small", text: t('common.buttons.cancel'), disabled: isCreatingReport, onClick: onClose })] }), onClose: onClose }));
};
exports.default = ReportQuestionModal;
//# sourceMappingURL=report-question-modal.js.map