import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("grond", {});
