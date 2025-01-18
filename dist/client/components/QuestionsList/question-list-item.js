"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const components_1 = require("client/components");
const services_1 = require("client/services");
const question_list_item_module_scss_1 = __importDefault(require("./question-list-item.module.scss"));
const ui_building_blocks_1 = require("client/ui-building-blocks");
const QuestionListItem = (props) => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const [displayCreatedAtInfo, setDisplayCreatedAtInfo] = (0, react_1.useState)(true);
    const { item, onItemClick } = props;
    (0, react_1.useLayoutEffect)(() => {
        if (!props.isFetching) {
            setDisplayCreatedAtInfo(!item.requestorAnsweredAt);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.isFetching]);
    return ((0, jsx_runtime_1.jsx)("div", { className: question_list_item_module_scss_1.default.item, onClick: onItemClick, children: (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { "data-testid": "title", text: item.text }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(components_1.UserAvatar, { userId: item.creatorId.toString(), size: "small", rounded: true }) })] }), (0, jsx_runtime_1.jsxs)("div", { children: [item.submittedTimes ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('question.info.submittedTimes', {
                                count: item.submittedTimes,
                            }), color: "secondary", size: "small" })) : null, displayCreatedAtInfo && ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('question.info.creationTimePassed', {
                                timePassed: (0, services_1.humanizeFromToNow)(item.createdAt, i18n.language),
                            }), color: "secondary", size: "small" })), item.requestorAnsweredAt ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('question.info.submissionTimePassed', {
                                timePassed: (0, services_1.humanizeFromToNow)(item.requestorAnsweredAt, i18n.language),
                            }), color: "secondary", size: "small" })) : null] })] }) }));
};
exports.default = QuestionListItem;
//# sourceMappingURL=question-list-item.js.map