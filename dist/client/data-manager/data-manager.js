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
exports.DataManager = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_query_1 = require("@tanstack/react-query");
const utils_1 = require("cat-shared/utils");
const api_1 = require("client/api");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const api_2 = require("./api");
const AcceptButton_1 = require("./components/AcceptButton");
const data_manager_module_scss_1 = __importDefault(require("./data-manager.module.scss"));
const TABLE_COLUMNS = ['type', 'category', 'text', 'options', 'correctOptions', ''];
const DataManager = () => {
    const queryClient = (0, react_query_1.useQueryClient)();
    const { data: questionCategories } = (0, api_1.useGetQuestionCategories)({});
    const { isLoading: isLoadingProposedQuestions, isFetching: isFetchingProposedQuestions, refetch: fetchProposedQuestions, data: proposedQuestions, } = (0, api_2.useGetProposedQuestions)();
    const { isFetching: isFetchingQuestionProposal, refetch: fetchQuestionProposal } = (0, api_2.useGetQuestionProposal)();
    const { mutateAsync: deleteProposedQuestions, isLoading: isDeletingProposedQuestions } = (0, api_2.useDeleteProposedQuestions)();
    (0, react_1.useLayoutEffect)(() => {
        document.title = 'CAT [Data Manager]';
    }, []);
    (0, react_1.useEffect)(() => {
        fetchProposedQuestions();
    }, [fetchProposedQuestions]);
    const onGenerateQuestionBtnClick = () => __awaiter(void 0, void 0, void 0, function* () {
        const res = yield fetchQuestionProposal();
        if (!res.isError) {
            queryClient.setQueryData([utils_1.ApiUrlPath.GetProposedQuestions], ({ count, data }) => {
                return {
                    count: count + 1,
                    data: [...data, res.data],
                };
            });
        }
    });
    const onRejectAllBtnClick = () => __awaiter(void 0, void 0, void 0, function* () {
        yield deleteProposedQuestions({
            questionIds: proposedQuestions.data.map(q => q._id.toString()),
        });
        queryClient.setQueryData([utils_1.ApiUrlPath.GetProposedQuestions], () => {
            return {
                count: 0,
                data: [],
            };
        });
    });
    const mapValue = (0, react_1.useCallback)((rowData, colName) => {
        const cellValue = rowData[colName];
        if (colName === TABLE_COLUMNS[1]) {
            return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: questionCategories.en.find(item => item.key === cellValue).text });
        }
        else if (colName === TABLE_COLUMNS[3]) {
            return ((0, jsx_runtime_1.jsx)("ul", { style: { paddingLeft: '15px' }, children: cellValue.map((option, i) => ((0, jsx_runtime_1.jsx)("li", { children: option }, i))) }));
        }
        else if (colName === TABLE_COLUMNS[4]) {
            return ((0, jsx_runtime_1.jsx)("ul", { style: { paddingLeft: '15px' }, children: cellValue.map((correctOptionIndex, i) => ((0, jsx_runtime_1.jsx)("li", { children: rowData.options[correctOptionIndex] }, i))) }));
        }
        else if (colName === TABLE_COLUMNS[5]) {
            return (0, jsx_runtime_1.jsx)(AcceptButton_1.AcceptButton, { question: rowData, disabled: isFetchingQuestionProposal });
        }
        else {
            return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: cellValue });
        }
    }, [questionCategories, isFetchingQuestionProposal]);
    const Footer = ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "error", text: "Reject all", loading: isDeletingProposedQuestions, disabled: isFetchingQuestionProposal, onClick: onRejectAllBtnClick }));
    return ((0, jsx_runtime_1.jsxs)("div", { className: data_manager_module_scss_1.default.dataManager, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { headerProps: {
                    text: 'Data Manager',
                    iconProps: {
                        name: 'DATABASE',
                    },
                    size: 'large',
                    marginBottom: 'small',
                }, maxWidth: "large", centered: true, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: "A place for managing all application data, especially for handling questions creation process.", marginBottom: "medium" }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { headerProps: {
                            text: `Proposed questions (${(proposedQuestions === null || proposedQuestions === void 0 ? void 0 : proposedQuestions.count) || 0})`,
                            marginBottom: 'xsmall',
                        }, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: "Generate question", loading: isFetchingQuestionProposal, disabled: isLoadingProposedQuestions || isFetchingProposedQuestions, onClick: onGenerateQuestionBtnClick }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppLoader, { active: isLoadingProposedQuestions || isFetchingProposedQuestions, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppTable, { columns: TABLE_COLUMNS, rows: (proposedQuestions === null || proposedQuestions === void 0 ? void 0 : proposedQuestions.data) || [], mapValue: mapValue, Footer: (proposedQuestions === null || proposedQuestions === void 0 ? void 0 : proposedQuestions.data.length) > 0 ? Footer : null, showRowNo: true }) })] })] })] }));
};
exports.DataManager = DataManager;
//# sourceMappingURL=data-manager.js.map