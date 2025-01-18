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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcceptButton = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_query_1 = require("@tanstack/react-query");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const api_1 = require("client/api");
const api_2 = require("../../api");
const AcceptButton = ({ question, disabled }) => {
    const queryClient = (0, react_query_1.useQueryClient)();
    const [loading, setLoading] = (0, react_1.useState)(false);
    const { mutateAsync: createQuestion } = (0, api_1.useCreateQuestion)();
    const { mutateAsync: deleteProposedQuestions } = (0, api_2.useDeleteProposedQuestions)();
    const questionId = question._id.toString();
    const onAcceptBtnClick = () => __awaiter(void 0, void 0, void 0, function* () {
        setLoading(true);
        yield createQuestion(question);
        yield deleteProposedQuestions({ questionIds: [questionId] });
        queryClient.setQueryData([utils_1.ApiUrlPath.GetProposedQuestions], ({ count, data }) => {
            return {
                count: count - 1,
                data: data.filter(item => item._id !== questionId),
            };
        });
        setLoading(false);
    });
    return (0, react_1.useMemo)(() => {
        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", text: "Accept", onClick: onAcceptBtnClick, loading: loading, disabled: disabled }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [loading, disabled]);
};
exports.AcceptButton = AcceptButton;
//# sourceMappingURL=accept-button.js.map