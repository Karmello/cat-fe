"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
const appForm_1 = require("./appForm");
describe('services / appForm', () => {
    describe('getCreateQuestionInitialValues', () => {
        it('should return initial values', () => {
            expect((0, appForm_1.getCreateQuestionInitialValues)(utils_1.QuestionType.SingleChoice)).toStrictEqual({
                type: utils_1.QuestionType.SingleChoice,
                category: '',
                text: '',
                numOfOptions: 2,
                options: {
                    1: '',
                    2: '',
                    3: '',
                    4: '',
                    5: '',
                    6: '',
                    7: '',
                    8: '',
                    9: '',
                    10: '',
                    11: '',
                    12: '',
                    13: '',
                    14: '',
                    15: '',
                },
                correctOptions: [],
            });
        });
    });
    describe('getSubmitQuestionInitialValues', () => {
        it('should return proper initial values when question not provided', () => {
            expect((0, appForm_1.getSubmitQuestionInitialValues)()).toStrictEqual({
                votes: {},
            });
        });
        it('should return proper initial values when question provided', () => {
            expect((0, appForm_1.getSubmitQuestionInitialValues)({
                options: ['option 1', 'option 2', 'option 3'],
            })).toStrictEqual({
                votes: {
                    0: false,
                    1: false,
                    2: false,
                },
            });
        });
        it('should return proper initial values when question and answered stats provided', () => {
            expect((0, appForm_1.getSubmitQuestionInitialValues)({
                options: ['option 1', 'option 2', 'option 3'],
                answeredStats: {
                    byRequestor: [1],
                },
            })).toStrictEqual({
                votes: {
                    0: false,
                    1: true,
                    2: false,
                },
            });
        });
    });
});
//# sourceMappingURL=appForm.test.js.map