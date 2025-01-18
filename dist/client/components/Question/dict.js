"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
exports.default = {
    [utils_1.Lang.EN]: {
        header: 'Can Answer That ?',
        nav: {
            info: '{{ current }} of {{ total }}',
            info_page: '{{ current }} of {{ total }} (#{{pageNo}})',
        },
        contextMenu: {
            items: {
                report: 'Report',
                delete: 'Delete',
            },
            msgs: {
                linkCopied: 'Link copied to clipboard',
                open: 'Open',
            },
        },
        buttons: {
            follow: 'Follow',
            unfollow: 'Followed',
        },
        info: {
            creationTimePassed: 'Created {{ timePassed }}',
            submissionTimePassed: 'Answered {{ timePassed }}',
            creationDateTime: '({{ dateTime }})',
            submittedTimes_one: 'Answered by {{ count }} user',
            submittedTimes: 'Answered by {{ count }} users',
        },
        content: {
            total: 'Total',
            average: 'Average',
            correctAnswer: 'Correct answer',
        },
        type: {
            [utils_1.QuestionType.SingleChoice]: 'Single choice',
            [utils_1.QuestionType.MultiChoice]: 'Multiple choice',
        },
    },
};
//# sourceMappingURL=dict.js.map