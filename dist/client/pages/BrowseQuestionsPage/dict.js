"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
exports.default = {
    [utils_1.Lang.EN]: {
        header: 'Question browser',
        fields: {
            filter: {
                [utils_1.Filter.All]: 'All questions',
                [utils_1.Filter.Created]: 'My questions',
                [utils_1.Filter.Answered]: 'Submitted',
                [utils_1.Filter.NotAnswered]: 'Waiting',
                [utils_1.Filter.Followed]: 'My follows',
            },
            categories: {
                label: 'Categories',
                placeholder: 'select ...',
            },
            search: {
                label: 'Text',
                placeholder: 'word_a word_b   or   "exact phrase"',
            },
        },
        list: {
            total: '{{ count }} in total',
        },
        buttons: {
            createdBy: 'Created by {{ username }}',
        },
        messages: [
            '- when filtering by categories, a question will need to be of at least one of selected categories to show up in the list',
            '- when searching by text, content of both - question title as well as its options - will be checked',
        ],
    },
};
//# sourceMappingURL=dict.js.map