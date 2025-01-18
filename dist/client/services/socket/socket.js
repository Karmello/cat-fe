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
Object.defineProperty(exports, "__esModule", { value: true });
exports.killQuestionSocket = exports.killUserSocket = exports.killRecoverEmailSocket = exports.stopQuestionSocket = exports.startQuestionSocket = exports.startUserSocket = exports.startRecoverEmailSocket = void 0;
const socket_io_client_1 = require("socket.io-client");
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
let recoverEmailSocket;
let userSocket;
let questionSocket;
const getUpdatedQuestion = (currentData, all, submittedTimes) => {
    return Object.assign(Object.assign({}, currentData), { data: [
            Object.assign(Object.assign({}, currentData.data[0]), { submittedTimes, answeredStats: Object.assign(Object.assign({}, currentData.data[0].answeredStats), { all }) }),
        ] });
};
const resetQuestionEventListeners = (queryClient, questionId) => {
    questionSocket.removeAllListeners();
    questionSocket.on('connect', () => {
        questionSocket.emit('room', 'question:' + questionId);
    });
    questionSocket.on('answer', ({ selectedIndexes }) => {
        queryClient.setQueryData([utils_1.ApiUrlPath.GetQuestion, questionId], (currentData) => {
            const question = currentData.data[0];
            const answersCount = (question.submittedTimes += selectedIndexes.length);
            const all = Object.assign({}, question.answeredStats.all);
            selectedIndexes.forEach((i) => {
                all[i] += 1;
            });
            return getUpdatedQuestion(currentData, all, answersCount);
        });
    });
};
const startRecoverEmailSocket = (email, setRecoverPassToken) => __awaiter(void 0, void 0, void 0, function* () {
    recoverEmailSocket = (0, socket_io_client_1.io)(window.location.origin, {
        path: process.env.API_PATH + '/socket.io/email',
    });
    recoverEmailSocket.on('connect', () => {
        recoverEmailSocket.emit('room', 'email:' + email);
    });
    recoverEmailSocket.on(utils_1.SocketEvent.EnablePasswordRecoveryField, data => {
        setRecoverPassToken(data.token);
    });
});
exports.startRecoverEmailSocket = startRecoverEmailSocket;
const startUserSocket = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    userSocket = (0, socket_io_client_1.io)(window.location.origin, {
        path: process.env.API_PATH + '/socket.io/users',
    });
    userSocket.on('connect', () => {
        userSocket.emit('room', 'user:' + userId);
    });
    userSocket.on(utils_1.SocketEvent.AppReload, () => {
        window.location.reload();
    });
    userSocket.on(utils_1.SocketEvent.Logout, () => {
        (0, services_1.removeLocalAuthUser)();
        window.location.reload();
    });
    userSocket.on(utils_1.SocketEvent.Logout, () => {
        (0, services_1.removeLocalAuthUser)();
        window.location.reload();
    });
});
exports.startUserSocket = startUserSocket;
const startQuestionSocket = (queryClient, questionId) => __awaiter(void 0, void 0, void 0, function* () {
    if (!questionSocket) {
        questionSocket = (0, socket_io_client_1.io)(window.location.origin, {
            path: process.env.API_PATH + '/socket.io/questions',
        });
        resetQuestionEventListeners(queryClient, questionId);
    }
    else {
        resetQuestionEventListeners(queryClient, questionId);
        questionSocket.emit('room', 'question:' + questionId);
    }
});
exports.startQuestionSocket = startQuestionSocket;
const stopQuestionSocket = () => {
    questionSocket === null || questionSocket === void 0 ? void 0 : questionSocket.removeAllListeners();
};
exports.stopQuestionSocket = stopQuestionSocket;
const killRecoverEmailSocket = () => {
    recoverEmailSocket === null || recoverEmailSocket === void 0 ? void 0 : recoverEmailSocket.disconnect();
};
exports.killRecoverEmailSocket = killRecoverEmailSocket;
const killUserSocket = () => {
    userSocket === null || userSocket === void 0 ? void 0 : userSocket.disconnect();
};
exports.killUserSocket = killUserSocket;
const killQuestionSocket = () => {
    questionSocket === null || questionSocket === void 0 ? void 0 : questionSocket.disconnect();
};
exports.killQuestionSocket = killQuestionSocket;
//# sourceMappingURL=socket.js.map