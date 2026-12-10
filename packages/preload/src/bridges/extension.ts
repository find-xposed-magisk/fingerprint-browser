import {ipcRenderer, webUtils} from 'electron';
import type {DB} from '../../../shared/types/db';

export const ExtensionBridge = {
  import: (filePath: string) => ipcRenderer.invoke('extension-import', filePath),
  getAll: () => ipcRenderer.invoke('extension-get-all'),
  applyToWindows: (extensionId: number, windowIds: number[]) =>
    ipcRenderer.invoke('extension-apply-to-windows', extensionId, windowIds),
  deleteExtensionWindows: (extensionId: number, windowIds: number[]) =>
    ipcRenderer.invoke('delete-extension-windows', extensionId, windowIds),
  getExtensionWindows: (extensionId: number) =>
    ipcRenderer.invoke('extension-get-windows', extensionId),
  createExtension: (extension: DB.Extension) => ipcRenderer.invoke('extension-create', extension),
  async uploadPackage(file: File, extensionId?: number) {
    const filePath = webUtils.getPathForFile(file);
    if (!filePath) {
      throw new Error('Select a local extension ZIP file');
    }
    return ipcRenderer.invoke('extension-upload-package', filePath, extensionId);
  },
  updateExtension: (extensionId: number, extension: Partial<DB.Extension>) =>
    ipcRenderer.invoke('extension-update', extensionId, extension),
  deleteExtension: (extensionId: number) => ipcRenderer.invoke('extension-delete', extensionId),
  syncWindowExtensions: (extensionId: number, windowIds: number[]) =>
    ipcRenderer.invoke('extension-sync-windows', extensionId, windowIds),
};
