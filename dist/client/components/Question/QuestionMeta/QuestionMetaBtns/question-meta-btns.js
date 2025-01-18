"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionMetaBtns = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const react_router_dom_1 = require("react-router-dom");
const react_query_1 = require("@tanstack/react-query");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const hooks_1 = require("client/hooks");
const services_1 = require("client/services");
const api_1 = require("client/api");
const QuestionMetaBtns = ({ question }) => {
    var _a;
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const queryClient = (0, react_query_1.useQueryClient)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const { mutateAsync: followQuestion, isLoading: isLoadingFollowQuestion } = (0, api_1.useFollowQuestion)();
    const { mutateAsync: unfollowQuestion, isLoading: isLoadingUnfollowQuestion } = (0, api_1.useUnfollowQuestion)();
    const onFollowBtnClick = () => {
        if (isFollowable) {
            if (!question.isRequestorFollowing) {
                followQuestion({ questionId: String(question === null || question === void 0 ? void 0 : question._id) })
                    .then(() => {
                    queryClient.setQueryData([utils_1.ApiUrlPath.GetQuestion, question === null || question === void 0 ? void 0 : question._id.toString()], (data) => {
                        return Object.assign(Object.assign({}, data), { data: [Object.assign(Object.assign({}, data.data[0]), { isRequestorFollowing: true })] });
                    });
                })
                    .catch(err => {
                    if (err === null || err === void 0 ? void 0 : err.msg) {
                        (0, services_1.displaySnackBar)(err.msg);
                        handleClose();
                    }
                });
            }
            else {
                unfollowQuestion({ questionId: String(question === null || question === void 0 ? void 0 : question._id) })
                    .then(() => {
                    queryClient.setQueryData([utils_1.ApiUrlPath.GetQuestion, question === null || question === void 0 ? void 0 : question._id.toString()], (data) => {
                        return Object.assign(Object.assign({}, data), { data: [Object.assign(Object.assign({}, data.data[0]), { isRequestorFollowing: false })] });
                    });
                })
                    .catch(err => {
                    if (err === null || err === void 0 ? void 0 : err.msg) {
                        (0, services_1.displaySnackBar)(err.msg);
                        handleClose();
                    }
                });
            }
        }
    };
    const handleClose = () => {
        navigateTo({ path: pathname, preventScroll: true });
    };
    const isFollowable = authUser && ((_a = authUser.config) === null || _a === void 0 ? void 0 : _a.confirmed) && authUser._id !== (question === null || question === void 0 ? void 0 : question.creatorId);
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: isFollowable && ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { text: (question === null || question === void 0 ? void 0 : question.isRequestorFollowing)
                ? t('question.buttons.unfollow')
                : t('question.buttons.follow'), iconName: (question === null || question === void 0 ? void 0 : question.isRequestorFollowing) ? 'CHECK' : undefined, iconPosition: (question === null || question === void 0 ? void 0 : question.isRequestorFollowing) ? 'right' : 'left', loading: isLoadingFollowQuestion || isLoadingUnfollowQuestion, disabled: !question, onClick: onFollowBtnClick, size: "small", variant: "info" })) }));
};
exports.QuestionMetaBtns = QuestionMetaBtns;
//# sourceMappingURL=question-meta-btns.js.map