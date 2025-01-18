"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var AppMsgCode;
(function (AppMsgCode) {
    // account
    AppMsgCode["ActivationLinkSent"] = "ACTIVATION_LINK_SENT";
    AppMsgCode["DeactivationLinkSent"] = "DEACTIVATION_LINK_SENT";
    AppMsgCode["RecoveryLinkSent"] = "RECOVERY_LINK_SENT";
    AppMsgCode["EmailConfirmed"] = "EMAIL_CONFIRMED";
    AppMsgCode["AccountRemoved"] = "ACCOUNT_REMOVED";
    AppMsgCode["EmailAlreadyConfirmed"] = "EMAIL_ALREADY_CONFIRMED";
    AppMsgCode["EmailNotConfirmed"] = "EMAIL_NOT_CONFIRMED";
    AppMsgCode["PaymentAlreadyMade"] = "PAYMENT_ALREADY_MADE";
    AppMsgCode["CouldNotConfirmPayment"] = "COULD_NOT_CONFIRM_PAYMENT";
    AppMsgCode["NotFullAccount"] = "NOT_FULL_ACCOUNT";
    AppMsgCode["TokenExpired"] = "TOKEN_EXPIRED";
    // user
    AppMsgCode["NoSuchUser"] = "NO_SUCH_USER";
    AppMsgCode["AuthenticationFailed"] = "AUTHENTICATION_FAILED";
    AppMsgCode["NoCredentialsProvided"] = "NO_CREDENTIALS_PROVIDED";
    AppMsgCode["UserDetailsUpdated"] = "USER_DETAILS_UPDATED";
    AppMsgCode["PasswordUpdated"] = "PASSWORD_UPDATED";
    AppMsgCode["PasswordRecovered"] = "PASSWORD_RECOVERED";
    AppMsgCode["AvatarUpdated"] = "AVATAR_UPDATED";
    // question
    AppMsgCode["NoSuchQuestion"] = "NO_SUCH_QUESTION";
    AppMsgCode["QuestionCreated"] = "QUESTION_CREATED";
    AppMsgCode["QuestionFollowed"] = "QUESTION_FOLLOWED";
    AppMsgCode["QuestionUnfollowed"] = "QUESTION_UNFOLLOWED";
    AppMsgCode["QuestionDeleted"] = "QUESTION_DELETED";
    AppMsgCode["QuestionMustHaveBeenDeleted"] = "QUESTION_MUST_HAVE_BEEN_DELETED";
    AppMsgCode["QuestionReported"] = "QUESTION_REPORTED";
    AppMsgCode["QuestionAlreadyFollowed"] = "QUESTION_ALREADY_FOLLOWED";
    AppMsgCode["QuestionAlreadyUnfollowed"] = "QUESTION_ALREADY_UNFOLLOWED";
    AppMsgCode["QuestionAlreadyReported"] = "QUESTION_ALREADY_REPORTED";
    // other
    AppMsgCode["SomethingWentWrong"] = "SOMETHING_WENT_WRONG";
    AppMsgCode["IllegalAction"] = "ILLEGAL_ACTION";
    AppMsgCode["CouldNotGetData"] = "COULD_NOT_GET_DATA";
})(AppMsgCode || (AppMsgCode = {}));
exports.default = AppMsgCode;
//# sourceMappingURL=AppMsgCode.js.map