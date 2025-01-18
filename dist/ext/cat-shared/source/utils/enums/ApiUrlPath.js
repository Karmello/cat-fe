"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ApiUrlPath;
(function (ApiUrlPath) {
    // account
    ApiUrlPath["ActivateAccount"] = "/account/activate";
    ApiUrlPath["DeactivateAccount"] = "/account/deactivate";
    ApiUrlPath["EnablePasswordRecovery"] = "/account/password-recovery";
    ApiUrlPath["GetActivationLink"] = "/account/activation-link";
    ApiUrlPath["GetDeactivationLink"] = "/account/deactivation-link";
    ApiUrlPath["GetRecoveryLink"] = "/account/recovery-link";
    ApiUrlPath["MakePayment"] = "/account/payment";
    // user
    ApiUrlPath["AuthenticateUser"] = "/user/authenticate";
    ApiUrlPath["GetTopUsers"] = "/users/top";
    ApiUrlPath["GetUser"] = "/user";
    ApiUrlPath["GetUserActivity"] = "/user/activity";
    ApiUrlPath["RecoverPassword"] = "/user/password/recover";
    ApiUrlPath["RegisterUser"] = "/user/register";
    ApiUrlPath["UpdatePassword"] = "/user/password/update";
    ApiUrlPath["UpdateUser"] = "/user/update";
    ApiUrlPath["UpdateAvatar"] = "/user/avatar/update";
    // question
    ApiUrlPath["CreateQuestion"] = "/question/create";
    ApiUrlPath["DeleteQuestion"] = "/question/delete";
    ApiUrlPath["GetQuestion"] = "/question";
    ApiUrlPath["GetQuestionCategories"] = "/question/categories";
    ApiUrlPath["GetQuestionProposal"] = "/question/proposal";
    // questions
    ApiUrlPath["GetQuestions"] = "/questions";
    ApiUrlPath["GetRandomQuestions"] = "/questions/random";
    ApiUrlPath["GetProposedQuestions"] = "/questions/proposed";
    ApiUrlPath["DeleteProposedQuestions"] = "/questions/proposed/delete";
    // answer
    ApiUrlPath["CreateAnswer"] = "/answer/create";
    // follow
    ApiUrlPath["CreateFollow"] = "/follow/create";
    ApiUrlPath["DeleteFollow"] = "/follow/delete";
    // report
    ApiUrlPath["CreateReport"] = "/report/create";
    // other
    ApiUrlPath["GetCountries"] = "/countries";
    ApiUrlPath["GetInfo"] = "/";
    ApiUrlPath["GetStats"] = "/stats";
})(ApiUrlPath || (ApiUrlPath = {}));
exports.default = ApiUrlPath;
//# sourceMappingURL=ApiUrlPath.js.map