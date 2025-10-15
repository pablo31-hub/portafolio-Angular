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
exports.CharactersComponent = void 0;
const core_1 = require("@angular/core");
const common_1 = require("@angular/common");
const paginator_1 = require("primeng/paginator");
const dynamicdialog_1 = require("primeng/dynamicdialog");
const character_detail_modal_component_1 = require("../shared/character-detail-modal/character-detail-modal.component");
const forms_1 = require("@angular/forms");
let CharactersComponent = (() => {
    let _classDecorators = [(0, core_1.Component)({
            selector: 'app-characters',
            standalone: true,
            imports: [common_1.NgIf, paginator_1.PaginatorModule, forms_1.FormsModule],
            templateUrl: './characters.component.html',
            styleUrl: './characters.component.scss',
            providers: [dynamicdialog_1.DialogService]
        })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var CharactersComponent = _classThis = class {
        constructor(characterService, dialogService) {
            this.characterService = characterService;
            this.dialogService = dialogService;
            this.characters = [];
            this.info = null;
            this.currentPage = 1;
            this.totalRecords = 0;
            this.rows = 20;
            this.first = 0;
            this.gender = '';
            this.status = '';
            this.species = '';
            this.name = '';
        }
        ngOnInit() {
            this.getAllCharacters();
        }
        getAllCharacters() {
            this.characterService.getAllCharacters(this.currentPage).subscribe({
                next: (res) => {
                    this.characters = res.body.items;
                    this.info = res.body.info;
                    this.totalRecords = this.info.count;
                    console.log('llamada completada');
                    console.log(this.characters);
                }
            });
        }
        onPageChange(event) {
            var _a;
            this.currentPage = ((_a = event.page) !== null && _a !== void 0 ? _a : 0) + 1;
            this.getAllCharacters();
        }
        showDetails(characterId) {
            this.modalRef = this.dialogService.open(character_detail_modal_component_1.CharacterDetailModalComponent, {
                data: {
                    id: characterId
                },
                width: '30vw',
                showHeader: false,
                focusOnShow: false
            });
        }
        searchCharacter() {
            const filters = {
                gender: this.gender || null,
                status: this.status || null,
                species: this.species || null
            };
            this.characterService.getCharactersByFilters(filters).subscribe({
                next: (res) => {
                    var _a, _b;
                    console.log('Respuesta completa:', res);
                    this.characters = (_b = (_a = res.body) === null || _a === void 0 ? void 0 : _a.items) !== null && _b !== void 0 ? _b : [];
                    console.log('Filtered characters:', this.characters);
                },
            });
        }
        searchCharactername() {
            if (this.name !== '') {
                this.characterService.getSpecificCharacter(this.name).subscribe({
                    next: (res) => {
                        var _a;
                        console.log((_a = res.body) === null || _a === void 0 ? void 0 : _a.items);
                        if (res.body) {
                            this.characters = res.body.items;
                        }
                    }
                });
            }
            if (this.name === '') {
                console.log('está vacío');
            }
        }
    };
    __setFunctionName(_classThis, "CharactersComponent");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        CharactersComponent = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return CharactersComponent = _classThis;
})();
exports.CharactersComponent = CharactersComponent;
