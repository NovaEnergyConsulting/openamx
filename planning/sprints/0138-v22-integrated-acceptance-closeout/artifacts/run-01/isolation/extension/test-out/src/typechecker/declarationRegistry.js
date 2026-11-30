"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setDeclaringRegistry = setDeclaringRegistry;
exports.fieldRegistry = fieldRegistry;
const declaringRegistries = new WeakMap();
function setDeclaringRegistry(declaration, registry) {
    declaringRegistries.set(declaration, registry);
}
function fieldRegistry(declaration, fallback) {
    return declaringRegistries.get(declaration) ?? fallback;
}
