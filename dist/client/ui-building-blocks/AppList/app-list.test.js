"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_list_1 = __importDefault(require("./app-list"));
const scrollToSpy = jest.spyOn(global, 'scrollTo');
describe('UI building blocks / AppList', () => {
    it('should render with default "data" prop', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_list_1.default, { renderItem: () => (0, jsx_runtime_1.jsx)("div", { "data-testid": "item", children: "item" }) }));
        expect(react_1.screen.queryByTestId('app-list')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('item')).toHaveLength(0);
    });
    it('should render an empty list', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_list_1.default, { data: { count: 0, data: [] }, renderItem: () => (0, jsx_runtime_1.jsx)("div", { "data-testid": "item", children: "item" }) }));
        expect(react_1.screen.queryByTestId('app-list')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('item')).toHaveLength(0);
    });
    it('should render a list with items', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_list_1.default, { data: { count: 2, data: [{ id: 1 }, { id: 2 }] }, renderItem: (item) => ((0, jsx_runtime_1.jsx)("div", { "data-testid": "item", children: "item" }, item.id)), isLoading: false, isFetching: false }));
        expect(react_1.screen.queryByTestId('app-list')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('item')).toHaveLength(2);
    });
    it('should render a list with title', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_list_1.default, { title: "List title", data: { count: 2, data: [{ id: 1 }, { id: 2 }] }, renderItem: (item) => ((0, jsx_runtime_1.jsx)("div", { "data-testid": "item", children: "item" }, item.id)), isLoading: false, isFetching: false }));
        expect(react_1.screen.queryByTestId('list')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('item')).toHaveLength(2);
        expect(react_1.screen.queryByText('List title')).toBeDefined();
    });
    it('should display appLoader', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_list_1.default, { isLoading: true, renderItem: () => (0, jsx_runtime_1.jsx)("div", { "data-testid": "item", children: "item" }) }));
        expect(react_1.screen.getByTestId('app-loader')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('item')).toHaveLength(0);
    });
    it('should display appLoader', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_list_1.default, { isFetching: true, data: { count: 0, data: [] }, renderItem: () => (0, jsx_runtime_1.jsx)("div", { "data-testid": "item", children: "item" }) }));
        expect(react_1.screen.getByTestId('app-loader')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('item')).toHaveLength(0);
    });
    it('should display scroll top button and click on it', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_list_1.default, { pageSize: 2, data: { count: 1, data: [{ id: 1 }] }, renderItem: (item) => ((0, jsx_runtime_1.jsx)("div", { "data-testid": "item", children: "item" }, item.id)), isLoading: false, isFetching: false }));
        const scrollTopBtn = react_1.screen.getByTestId('scroll-top-btn');
        expect(scrollTopBtn).toBeDefined();
        react_1.fireEvent.click(scrollTopBtn);
        expect(scrollToSpy).toHaveBeenCalledTimes(1);
        expect(scrollToSpy).toHaveBeenCalledWith({ behavior: 'smooth', top: 0 });
    });
});
//# sourceMappingURL=app-list.test.js.map