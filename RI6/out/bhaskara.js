"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var calc_1 = __importDefault(require("./calc"));
var Baskhara = /** @class */ (function (_super) {
    __extends(Baskhara, _super);
    function Baskhara() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Baskhara.prototype.calcula = function (n1, n2, n3) {
        var delta = (Math.pow(n2, 2)) - 4 * n1 * n3;
        if (delta < 0) {
            return "As raízes não existem (delta negativo).";
        }
        var x1 = (-n2 + Math.sqrt(delta)) / (2 * n1);
        var x2 = (-n2 - Math.sqrt(delta)) / (2 * n1);
        return "".concat(x1, " e ").concat(x2);
    };
    return Baskhara;
}(calc_1.default));
exports.default = Baskhara;
