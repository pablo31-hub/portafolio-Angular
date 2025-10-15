"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CharacterDetailModalComponent = void 0;
const core_1 = require("@angular/core");
const common_1 = require("@angular/common");
const button_1 = require("primeng/button");
let CharacterDetailModalComponent = (() => {
    let _classDecorators = [(0, core_1.Component)({
            selector: 'app-character-detail-modal',
            imports: [common_1.NgIf, button_1.ButtonModule],
            templateUrl: './character-detail-modal.component.html',
            styleUrl: './character-detail-modal.component.scss'
        })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var CharacterDetailModalComponent = _classThis = class {
        constructor(ref, config, CharacterService) {
            this.ref = ref;
            this.config = config;
            this.CharacterService = CharacterService;
        }
        ngOnInit() {
            var _a, _b;
            if (this.config.data) {
                if (this.config.data.id) {
                    console.log('tengo el id ->', (_a = this.config.data) === null || _a === void 0 ? void 0 : _a.id);
                    this.getCharacter((_b = this.config.data) === null || _b === void 0 ? void 0 : _b.id);
                }
            }
        }
        getCharacter(id) {
            this.CharacterService.getCharacter(id).subscribe({
                next: (res) => {
                    if (res.body) {
                        this.character = res.body;
                        console.log('el character -->', this.character);
                    }
                }
            });
        }
        close() {
            this.ref.close();
        }
    };
    __setFunctionName(_classThis, "CharacterDetailModalComponent");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        CharacterDetailModalComponent = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return CharacterDetailModalComponent = _classThis;
})();
exports.CharacterDetailModalComponent = CharacterDetailModalComponent;
