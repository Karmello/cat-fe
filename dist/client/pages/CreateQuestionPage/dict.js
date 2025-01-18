"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
exports.default = {
    [utils_1.Lang.EN]: {
        header: 'Question creator',
        headerPreview: 'New question (PREVIEW)',
        fields: {
            type: {
                label: 'Type',
                options: {
                    singleChoice: 'Single choice',
                    multiChoice: 'Multiple choice',
                },
            },
            yourQuestion: 'Question',
            answerNumber: 'Option {{ n }}',
            numOfOptions: 'Number of options to choose from',
            category: {
                label: 'Category',
                placeholder: 'select ...',
            },
            correctOptions: {
                label: 'Correct options',
                placeholder: 'select ...',
            },
        },
        messages: [
            '- please use English language',
            '- be careful when filling in this form, as you will not be able to edit this data later',
            '- you will see the preview of your new question before adding it',
        ],
    },
};
//# sourceMappingURL=dict.js.map