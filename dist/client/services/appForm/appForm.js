"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSubmitQuestionInitialValues = exports.getCreateQuestionInitialValues = void 0;
const times_1 = __importDefault(require("lodash/times"));
const utils_1 = require("cat-shared/utils");
const getCreateQuestionInitialValues = (type = utils_1.QuestionType.SingleChoice, category = '', text = '') => {
    const numOfOptions = 2;
    const values = {
        type,
        category,
        text,
        numOfOptions,
        options: {},
        correctOptions: [],
    };
    (0, times_1.default)(utils_1.MAX_NUM_OF_QUESTION_OPTIONS, i => {
        values.options[i + 1] = '';
    });
    return values;
};
exports.getCreateQuestionInitialValues = getCreateQuestionInitialValues;
const getSubmitQuestionInitialValues = (question) => {
    const values = {
        votes: {},
    };
    (0, times_1.default)(question === null || question === void 0 ? void 0 : question.options.length, i => {
        values.votes[i] = false;
    });
    if (question === null || question === void 0 ? void 0 : question.answeredStats) {
        (0, times_1.default)(question.answeredStats.byRequestor.length, i => {
            values.votes[question.answeredStats.byRequestor[i]] = true;
        });
    }
    return values;
};
exports.getSubmitQuestionInitialValues = getSubmitQuestionInitialValues;
//# sourceMappingURL=appForm.js.map