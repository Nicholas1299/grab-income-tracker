const { contextBridge } = require("electron");
const Tesseract = require("tesseract.js");

contextBridge.exposeInMainWorld("electronTesseract", Tesseract);
