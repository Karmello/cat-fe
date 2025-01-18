"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionVoteResults = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const question_answers_list_item_1 = __importDefault(require("../QuestionAnswersListItem/question-answers-list-item"));
const QuestionVoteResults = ({ question }) => {
    const totalVotesNum = question.options.reduce((acc, current, i) => { var _a; return (acc += (_a = question.answeredStats) === null || _a === void 0 ? void 0 : _a.all[i]); }, 0);
    const statsData = question.options.map((option, i) => {
        var _a, _b;
        const numOfVotes = (_a = question.answeredStats) === null || _a === void 0 ? void 0 : _a.all[i];
        const percentage = Number(((numOfVotes / totalVotesNum) * 100).toFixed(1));
        return {
            no: Number(i + 1),
            votes: numOfVotes,
            percentage,
            didAuthUserVote: (_b = question.answeredStats) === null || _b === void 0 ? void 0 : _b.byRequestor.includes(i),
        };
    });
    const fullyCorrect = question.correctOptions.sort((a, b) => a - b).toString() ===
        question.answeredStats.byRequestor.sort((a, b) => a - b).toString();
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [statsData
                .sort((a, b) => b.votes - a.votes)
                .map((item, i) => {
                const votesCount = item.votes > 0 ? `${item.votes}x` : '-';
                return ((0, jsx_runtime_1.jsx)(question_answers_list_item_1.default, { last: i === statsData.length - 1, marked: i < statsData.length && item.didAuthUserVote, correct: question.correctOptions.includes(item.no - 1), content: question.options[item.no - 1], count: {
                        item: votesCount,
                        percentage: statsData[i].percentage,
                        total: (totalVotesNum || 0) + 'x',
                    } }, i));
            }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { position: "center", children: [fullyCorrect ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppIcon, { name: "THUMBS_UP", variant: "success", size: "xlarge" })) : null, !fullyCorrect ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppIcon, { name: "THUMBS_DOWN", variant: "error", size: "xlarge" })) : null] })] }));
};
exports.QuestionVoteResults = QuestionVoteResults;
//# sourceMappingURL=question-vote-results.js.map