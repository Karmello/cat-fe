"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const http_proxy_middleware_1 = require("http-proxy-middleware");
const helmet_1 = __importDefault(require("helmet"));
const controllers_1 = require("./controllers");
const { NODE_ENV, SERVER_PORT, API_URL, API_PATH, RECAPTCHA_SITE_KEY } = process.env;
const PORT = SERVER_PORT || process.env.PORT;
const app = (0, express_1.default)();
if (NODE_ENV === 'production') {
    app.enable('trust proxy');
    app.use((req, res, next) => {
        if (req.secure) {
            next();
        }
        else {
            res.redirect('https://' + req.hostname + req.url);
        }
    });
}
app.use(helmet_1.default.frameguard());
app.use(helmet_1.default.hidePoweredBy());
app.use(helmet_1.default.contentSecurityPolicy({
    directives: Object.assign(Object.assign({}, helmet_1.default.contentSecurityPolicy.getDefaultDirectives()), { 'img-src': [
            "'self'",
            'blob: data',
            'data:',
            'flagsapi.com',
            'cat-fe-assets.s3.eu-central-1.amazonaws.com',
        ], 'connect-src': [
            "'self'",
            'cat-local.s3.eu-central-1.amazonaws.com',
            'cat-develop.s3.eu-central-1.amazonaws.com',
            'cat-staging.s3.eu-central-1.amazonaws.com',
            'cat-product.s3.eu-central-1.amazonaws.com',
        ], 'script-src': [
            "'self'",
            'https://www.google.com/recaptcha/',
            'https://www.gstatic.com/recaptcha/',
        ], 'frame-src': [
            "'self'",
            'https://www.google.com/recaptcha/',
            'https://recaptcha.google.com/recaptcha/',
        ] }),
}));
app.use(API_PATH, (0, http_proxy_middleware_1.createProxyMiddleware)({
    target: API_URL,
    pathRewrite: { '^/api': '' },
    changeOrigin: true,
    secure: NODE_ENV === 'production',
}));
if (NODE_ENV === 'production') {
    app.get('*.js', (req, res, next) => {
        if (req.header('Accept-Encoding').includes('br')) {
            req.url = req.url + '.br';
            res.set('Content-Encoding', 'br');
            res.set('Content-Type', 'application/javascript; charset=UTF-8');
        }
        next();
    });
}
app.get('/info', controllers_1.InfoController);
app.get('/', controllers_1.RootController);
app.use(express_1.default.static('build/client'));
app.get('*', controllers_1.RootController);
if (NODE_ENV !== 'test') {
    const onStarted = () => {
        console.log(`Server listening on port ${PORT}`, { NODE_ENV, API_URL, RECAPTCHA_SITE_KEY }, '\n');
    };
    (0, http_1.createServer)(app).listen(PORT, onStarted);
}
exports.default = app;
//# sourceMappingURL=index.js.map