"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.appConfig = void 0;
const core_1 = require("@angular/core");
const router_1 = require("@angular/router");
const app_routes_1 = require("./app.routes");
const http_1 = require("@angular/common/http");
const config_1 = require("primeng/config");
const lara_1 = __importDefault(require("@primeng/themes/lara"));
const async_1 = require("@angular/platform-browser/animations/async");
exports.appConfig = {
    providers: [(0, core_1.provideZoneChangeDetection)({ eventCoalescing: true }),
        (0, router_1.provideRouter)(app_routes_1.routes),
        (0, http_1.provideHttpClient)(),
        (0, async_1.provideAnimationsAsync)(),
        (0, config_1.providePrimeNG)({
            theme: {
                preset: lara_1.default
            }
        })
    ]
};
