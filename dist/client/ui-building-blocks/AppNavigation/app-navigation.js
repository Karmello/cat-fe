"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const AppNavigation = ({ data = { count: 0, data: [] }, isDisabled, pageSize, activePage, onPageChange, }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const totalPages = Math.ceil(data.count / pageSize) || 1;
    if (activePage === undefined || !onPageChange || totalPages <= 1) {
        return null;
    }
    return ((0, jsx_runtime_1.jsxs)("div", { "data-testid": "app-navigation", children: [(0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGridLayout, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormSelect, { options: Array.from({ length: totalPages }).map((value, index) => ({
                            value: String(index + 1),
                            text: t('common.list.pagination.pageNo', { pageNo: index + 1 }),
                        })), value: String(activePage), onChange: e => onPageChange(Number(e.target.value)) }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { gapSize: "xsmall", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", size: "small", iconName: "ANGLE_DOUBLE_LEFT", onClick: () => onPageChange(1), disabled: isDisabled || activePage === 1 }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", size: "small", iconName: "CHEVRON_LEFT", onClick: () => onPageChange(activePage - 1), disabled: isDisabled || activePage === 1 }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", size: "small", iconName: "CHEVRON_RIGHT", onClick: () => onPageChange(activePage + 1), disabled: isDisabled || activePage === totalPages }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", size: "small", iconName: "ANGLE_DOUBLE_RIGHT", onClick: () => onPageChange(totalPages), disabled: isDisabled || activePage === totalPages })] })] }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" })] }));
};
exports.default = AppNavigation;
//# sourceMappingURL=app-navigation.js.map