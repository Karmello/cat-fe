"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (showQuestionModal) => {
    var _a;
    if (showQuestionModal) {
        (_a = document.getElementById('app-modal-content')) === null || _a === void 0 ? void 0 : _a.scrollTo(0, 0);
    }
    else {
        window.scrollTo(0, 0);
    }
};
//# sourceMappingURL=fixScrollPosition.js.map