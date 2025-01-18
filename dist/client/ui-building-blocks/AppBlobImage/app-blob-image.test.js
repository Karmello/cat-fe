"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const services_1 = require("client/services");
const app_blob_image_1 = __importDefault(require("./app-blob-image"));
const mockReadFromBucket = jest.fn(src => {
    return Promise.resolve({ data: 'image', src });
});
const mockCreateObjectURL = jest.fn(() => 'blob:url');
jest.mock('client/aws', () => ({
    readFromBucket: (src) => mockReadFromBucket(src),
}));
URL.createObjectURL = mockCreateObjectURL;
describe('UI building blocks / AppBlobImage', () => {
    beforeEach(() => {
        mockReadFromBucket.mockClear();
        mockCreateObjectURL.mockClear();
    });
    it('should load an image', () => __awaiter(void 0, void 0, void 0, function* () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_blob_image_1.default, { src: "src" }));
        expect(react_1.screen.getByTestId('default-image')).toBeDefined();
        yield (0, react_1.waitFor)(() => {
            expect(mockReadFromBucket).toHaveBeenCalledTimes(1);
        });
        yield (0, react_1.waitFor)(() => {
            expect(mockReadFromBucket).toHaveBeenCalledWith('src');
        });
        yield (0, react_1.waitFor)(() => {
            expect(mockCreateObjectURL).toHaveBeenCalledTimes(1);
        });
        yield (0, react_1.waitFor)(() => {
            expect((0, services_1.getBlob)('src')).toBe('blob:url');
        });
    }));
    it('should use an existing blob url', () => __awaiter(void 0, void 0, void 0, function* () {
        (0, services_1.setBlob)('src', 'url');
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_blob_image_1.default, { src: "src" }));
        expect(react_1.screen.queryByTestId('loaded-image')).toBeDefined();
    }));
});
//# sourceMappingURL=app-blob-image.test.js.map