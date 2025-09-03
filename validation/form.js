"use strict";
// tiny-validate.ts
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.boolean = exports.number = exports.string = void 0;
exports.literal = literal;
exports.enumValues = enumValues;
exports.union = union;
exports.tuple = tuple;
exports.object = object;
exports.optional = optional;
var ok = function (data) { return ({ success: true, data: data }); };
var err = function (msg) { return ({ success: false, errors: [msg] }); };
var pp = function (path) { return (path.length ? path.join(".") + ":" : ""); };
function schema(parser) {
    return {
        parse: function (v, path) {
            if (path === void 0) { path = []; }
            return parser(v, path);
        },
    };
}
// ---------- Primitive schemas ----------
exports.string = schema(function (v, path) {
    return typeof v === "string" ? ok(v) : err("".concat(pp(path), " expected string"));
});
exports.number = schema(function (v, path) {
    return typeof v === "number" && Number.isFinite(v) ? ok(v) : err("".concat(pp(path), " expected number"));
});
exports.boolean = schema(function (v, path) {
    return typeof v === "boolean" ? ok(v) : err("".concat(pp(path), " expected boolean"));
});
// ---------- Literal ----------
function literal(lit) {
    return schema(function (v, path) { return (v === lit ? ok(lit) : err("".concat(pp(path), " expected ").concat(JSON.stringify(lit)))); });
}
// ---------- Enum ----------
function enumValues(e) {
    var values = new Set(Object.values(e));
    return schema(function (v, path) {
        return values.has(v) ? ok(v) : err("".concat(pp(path), " expected one of ").concat(__spreadArray([], values, true).join(", ")));
    });
}
// ---------- Union (fixed typing) ----------
function union() {
    var schemas = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        schemas[_i] = arguments[_i];
    }
    return schema(function (v, path) {
        var errors = [];
        for (var _i = 0, schemas_1 = schemas; _i < schemas_1.length; _i++) {
            var s = schemas_1[_i];
            var r = s.parse(v, path);
            if (r.success)
                return r;
            errors.push.apply(errors, r.errors);
        }
        return { success: false, errors: errors };
    });
}
// ---------- Tuple ----------
function tuple() {
    var schemas = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        schemas[_i] = arguments[_i];
    }
    return schema(function (v, path) {
        if (!Array.isArray(v))
            return err("".concat(pp(path), " expected tuple"));
        if (v.length !== schemas.length)
            return err("".concat(pp(path), " length mismatch"));
        var out = [];
        var errors = [];
        schemas.forEach(function (s, i) {
            var r = s.parse(v[i], __spreadArray(__spreadArray([], path, true), [String(i)], false));
            if (r.success)
                out[i] = r.data;
            else
                errors.push.apply(errors, r.errors);
        });
        return errors.length ? { success: false, errors: errors } : ok(out);
    });
}
// ---------- Object (fixed typing) ----------
function object(shape) {
    return schema(function (v, path) {
        if (typeof v !== "object" || v === null)
            return err("".concat(pp(path), " expected object"));
        var out = {};
        var errors = [];
        for (var key in shape) {
            var r = shape[key].parse(v[key], __spreadArray(__spreadArray([], path, true), [key], false));
            if (r.success)
                out[key] = r.data;
            else
                errors.push.apply(errors, r.errors);
        }
        return errors.length ? { success: false, errors: errors } : ok(out);
    });
}
// ---------- Optional ----------
function optional(inner) {
    return schema(function (v, path) { return (v === undefined ? ok(undefined) : inner.parse(v, path)); });
}
// ---------------- Example Usage ----------------
var Name = exports.string;
var Age = union(exports.number, literal("unknown"));
var Status;
(function (Status) {
    Status["Active"] = "Active";
    Status["Inactive"] = "Inactive";
})(Status || (Status = {}));
var StatusSchema = enumValues(Status);
var Location = tuple(exports.number, exports.number);
var Person = object({
    name: Name,
    age: Age,
    status: StatusSchema,
    location: optional(Location),
});
// Demo
var inputs = [
    { name: "Alice", age: 20, status: "Active", location: [10, 20] },
    { name: "Bob", age: "unknown", status: "Inactive" },
    { name: "Charlie", age: -5, status: "Active" },
];
for (var _i = 0, inputs_1 = inputs; _i < inputs_1.length; _i++) {
    var input = inputs_1[_i];
    var r = Person.parse(input);
    console.log(r.success ? "✅ OK:" : "❌ ERR:", r);
}
