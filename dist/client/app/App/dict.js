"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
exports.default = {
    [utils_1.Lang.EN]: {
        modals: {
            deleteQuestion: {
                header: 'Warning',
                description: 'You are about to delete your question. Are you sure you want to do this ?',
            },
            reportQuestion: {
                header: 'Report question',
                description: 'What is the reason you are reporting this query ?',
                reasons: {
                    [utils_1.ReportReason.BadContent]: 'It has got an inappropriate content',
                    [utils_1.ReportReason.Duplicate]: 'It is a duplicate',
                    [utils_1.ReportReason.WrongLanguage]: 'It is written in a wrong language',
                    [utils_1.ReportReason.WrongCategory]: 'It has got a wrong category',
                    [utils_1.ReportReason.Other]: 'Other',
                },
            },
            noAccess: {
                header: 'Stop',
                description: {
                    actionNotAllowedReasonOne: 'You need to be logged in.',
                    actionNotAllowedReasonTwo: 'You need to confirm your e-mail.',
                    actionNotAllowedReasonThree: 'To activate all the features for good, please go to settings and make one time payment.',
                },
            },
            deleteAccount: {
                header: 'Deactivation',
                content: 'Are you sure you want to proceed with this action ?',
            },
        },
    },
};
//# sourceMappingURL=dict.js.map