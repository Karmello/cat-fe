"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Theme = exports.FormName = exports.Direction = void 0;
var Direction;
(function (Direction) {
    Direction["Prev"] = "PREV";
    Direction["Next"] = "NEXT";
})(Direction || (exports.Direction = Direction = {}));
var FormName;
(function (FormName) {
    FormName["AuthenticationForm"] = "AUTHENTICATION_FORM";
    FormName["CreateQuestionForm"] = "CREATE_QUESTION_FORM";
    FormName["QuestionSubmitForm"] = "QUESTION_SUBMIT_FORM";
    FormName["RegistrationForm"] = "REGISTRATION_FORM";
    FormName["RecoverPasswordForm"] = "RECOVER_PASSWORD_FORM";
})(FormName || (exports.FormName = FormName = {}));
var Theme;
(function (Theme) {
    Theme["light"] = "light";
    Theme["dark"] = "dark";
})(Theme || (exports.Theme = Theme = {}));
//# sourceMappingURL=enums.js.map