(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DriveProvider",
    ()=>DriveProvider,
    "useDrive",
    ()=>useDrive
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-drive-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$drive$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/drive-utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const DriveContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function DriveProvider({ children }) {
    _s();
    const [files, setFiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockFiles"]);
    const [folders, setFolders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockFolders"]);
    const [selectedFiles, setSelectedFiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentFolderId, setCurrentFolderId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [viewMode, setViewModeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('grid');
    const [sortBy, setSortByState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('date');
    const [sortOrder, setSortOrderState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('desc');
    const [searchFilter, setSearchFilterState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [uploadQueue, setUploadQueue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [storageQuota, setStorageQuota] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockStorageQuota"]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // File operations
    const uploadFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[uploadFiles]": async (filesToUpload, folderId)=>{
            setIsLoading(true);
            const newFiles = [];
            const progressItems = [];
            for (const file of filesToUpload){
                const fileId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
                const extension = file.name.split('.').pop() || '';
                const fileType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$drive$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFileType"])(extension);
                // Create upload progress
                progressItems.push({
                    fileId,
                    fileName: file.name,
                    progress: 0,
                    status: 'uploading',
                    size: file.size,
                    uploadedBytes: 0
                });
                // Simulate upload progress
                const driveFile = {
                    id: fileId,
                    name: file.name,
                    type: fileType,
                    extension,
                    size: file.size,
                    mimeType: file.type,
                    url: URL.createObjectURL(file),
                    folderId: folderId || currentFolderId,
                    isStarred: false,
                    isShared: false,
                    tags: [],
                    uploadedAt: new Date(),
                    modifiedAt: new Date(),
                    accessedAt: new Date(),
                    uploadedBy: 'current-user@example.com',
                    version: 1
                };
                newFiles.push(driveFile);
            }
            setUploadQueue(progressItems);
            // Simulate upload completion
            setTimeout({
                "DriveProvider.useCallback[uploadFiles]": ()=>{
                    setFiles({
                        "DriveProvider.useCallback[uploadFiles]": (prev)=>[
                                ...newFiles,
                                ...prev
                            ]
                    }["DriveProvider.useCallback[uploadFiles]"]);
                    setUploadQueue([]);
                    setStorageQuota({
                        "DriveProvider.useCallback[uploadFiles]": (prev)=>({
                                ...prev,
                                used: prev.used + newFiles.reduce({
                                    "DriveProvider.useCallback[uploadFiles]": (sum, f)=>sum + f.size
                                }["DriveProvider.useCallback[uploadFiles]"], 0)
                            })
                    }["DriveProvider.useCallback[uploadFiles]"]);
                    setIsLoading(false);
                }
            }["DriveProvider.useCallback[uploadFiles]"], 2000);
        }
    }["DriveProvider.useCallback[uploadFiles]"], [
        currentFolderId
    ]);
    const deleteFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[deleteFiles]": async (fileIds)=>{
            setIsLoading(true);
            // Calculate freed space
            const deletedFiles = files.filter({
                "DriveProvider.useCallback[deleteFiles].deletedFiles": (f)=>fileIds.includes(f.id)
            }["DriveProvider.useCallback[deleteFiles].deletedFiles"]);
            const freedSpace = deletedFiles.reduce({
                "DriveProvider.useCallback[deleteFiles].freedSpace": (sum, f)=>sum + f.size
            }["DriveProvider.useCallback[deleteFiles].freedSpace"], 0);
            setFiles({
                "DriveProvider.useCallback[deleteFiles]": (prev)=>prev.filter({
                        "DriveProvider.useCallback[deleteFiles]": (file)=>!fileIds.includes(file.id)
                    }["DriveProvider.useCallback[deleteFiles]"])
            }["DriveProvider.useCallback[deleteFiles]"]);
            setSelectedFiles([]);
            setStorageQuota({
                "DriveProvider.useCallback[deleteFiles]": (prev)=>({
                        ...prev,
                        used: Math.max(0, prev.used - freedSpace)
                    })
            }["DriveProvider.useCallback[deleteFiles]"]);
            setIsLoading(false);
        }
    }["DriveProvider.useCallback[deleteFiles]"], [
        files
    ]);
    const renameFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[renameFile]": async (fileId, newName)=>{
            setFiles({
                "DriveProvider.useCallback[renameFile]": (prev)=>prev.map({
                        "DriveProvider.useCallback[renameFile]": (file)=>file.id === fileId ? {
                                ...file,
                                name: newName,
                                modifiedAt: new Date()
                            } : file
                    }["DriveProvider.useCallback[renameFile]"])
            }["DriveProvider.useCallback[renameFile]"]);
        }
    }["DriveProvider.useCallback[renameFile]"], []);
    const moveFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[moveFiles]": async (fileIds, targetFolderId)=>{
            setFiles({
                "DriveProvider.useCallback[moveFiles]": (prev)=>prev.map({
                        "DriveProvider.useCallback[moveFiles]": (file)=>fileIds.includes(file.id) ? {
                                ...file,
                                folderId: targetFolderId,
                                modifiedAt: new Date()
                            } : file
                    }["DriveProvider.useCallback[moveFiles]"])
            }["DriveProvider.useCallback[moveFiles]"]);
            setSelectedFiles([]);
        }
    }["DriveProvider.useCallback[moveFiles]"], []);
    const downloadFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[downloadFiles]": async (fileIds)=>{
            // Mock download - in real app would trigger actual downloads
            console.log('Downloading files:', fileIds);
            // Update access time
            setFiles({
                "DriveProvider.useCallback[downloadFiles]": (prev)=>prev.map({
                        "DriveProvider.useCallback[downloadFiles]": (file)=>fileIds.includes(file.id) ? {
                                ...file,
                                accessedAt: new Date()
                            } : file
                    }["DriveProvider.useCallback[downloadFiles]"])
            }["DriveProvider.useCallback[downloadFiles]"]);
        }
    }["DriveProvider.useCallback[downloadFiles]"], []);
    const starFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[starFile]": async (fileId, starred)=>{
            setFiles({
                "DriveProvider.useCallback[starFile]": (prev)=>prev.map({
                        "DriveProvider.useCallback[starFile]": (file)=>file.id === fileId ? {
                                ...file,
                                isStarred: starred,
                                modifiedAt: new Date()
                            } : file
                    }["DriveProvider.useCallback[starFile]"])
            }["DriveProvider.useCallback[starFile]"]);
        }
    }["DriveProvider.useCallback[starFile]"], []);
    // Folder operations
    const createFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[createFolder]": async (name, parentId)=>{
            const newFolder = {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                name,
                parentId: parentId || currentFolderId,
                isShared: false,
                createdAt: new Date(),
                modifiedAt: new Date(),
                fileCount: 0,
                size: 0
            };
            setFolders({
                "DriveProvider.useCallback[createFolder]": (prev)=>[
                        ...prev,
                        newFolder
                    ]
            }["DriveProvider.useCallback[createFolder]"]);
        }
    }["DriveProvider.useCallback[createFolder]"], [
        currentFolderId
    ]);
    const deleteFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[deleteFolder]": async (folderId)=>{
            // Delete folder and all files in it
            const filesToDelete = files.filter({
                "DriveProvider.useCallback[deleteFolder].filesToDelete": (f)=>f.folderId === folderId
            }["DriveProvider.useCallback[deleteFolder].filesToDelete"]);
            const freedSpace = filesToDelete.reduce({
                "DriveProvider.useCallback[deleteFolder].freedSpace": (sum, f)=>sum + f.size
            }["DriveProvider.useCallback[deleteFolder].freedSpace"], 0);
            setFolders({
                "DriveProvider.useCallback[deleteFolder]": (prev)=>prev.filter({
                        "DriveProvider.useCallback[deleteFolder]": (folder)=>folder.id !== folderId
                    }["DriveProvider.useCallback[deleteFolder]"])
            }["DriveProvider.useCallback[deleteFolder]"]);
            setFiles({
                "DriveProvider.useCallback[deleteFolder]": (prev)=>prev.filter({
                        "DriveProvider.useCallback[deleteFolder]": (file)=>file.folderId !== folderId
                    }["DriveProvider.useCallback[deleteFolder]"])
            }["DriveProvider.useCallback[deleteFolder]"]);
            setStorageQuota({
                "DriveProvider.useCallback[deleteFolder]": (prev)=>({
                        ...prev,
                        used: Math.max(0, prev.used - freedSpace)
                    })
            }["DriveProvider.useCallback[deleteFolder]"]);
        }
    }["DriveProvider.useCallback[deleteFolder]"], [
        files
    ]);
    const renameFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[renameFolder]": async (folderId, newName)=>{
            setFolders({
                "DriveProvider.useCallback[renameFolder]": (prev)=>prev.map({
                        "DriveProvider.useCallback[renameFolder]": (folder)=>folder.id === folderId ? {
                                ...folder,
                                name: newName,
                                modifiedAt: new Date()
                            } : folder
                    }["DriveProvider.useCallback[renameFolder]"])
            }["DriveProvider.useCallback[renameFolder]"]);
        }
    }["DriveProvider.useCallback[renameFolder]"], []);
    // Selection
    const selectFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[selectFile]": (fileId)=>{
            setSelectedFiles({
                "DriveProvider.useCallback[selectFile]": (prev)=>{
                    if (prev.includes(fileId)) {
                        return prev.filter({
                            "DriveProvider.useCallback[selectFile]": (id)=>id !== fileId
                        }["DriveProvider.useCallback[selectFile]"]);
                    }
                    return [
                        ...prev,
                        fileId
                    ];
                }
            }["DriveProvider.useCallback[selectFile]"]);
        }
    }["DriveProvider.useCallback[selectFile]"], []);
    const selectMultipleFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[selectMultipleFiles]": (fileIds)=>{
            setSelectedFiles(fileIds);
        }
    }["DriveProvider.useCallback[selectMultipleFiles]"], []);
    const clearSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[clearSelection]": ()=>{
            setSelectedFiles([]);
        }
    }["DriveProvider.useCallback[clearSelection]"], []);
    const selectAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[selectAll]": ()=>{
            const currentFiles = files.filter({
                "DriveProvider.useCallback[selectAll].currentFiles": (f)=>f.folderId === currentFolderId
            }["DriveProvider.useCallback[selectAll].currentFiles"]);
            setSelectedFiles(currentFiles.map({
                "DriveProvider.useCallback[selectAll]": (f)=>f.id
            }["DriveProvider.useCallback[selectAll]"]));
        }
    }["DriveProvider.useCallback[selectAll]"], [
        files,
        currentFolderId
    ]);
    // Navigation
    const navigateToFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[navigateToFolder]": (folderId)=>{
            setCurrentFolderId(folderId);
            clearSelection();
        }
    }["DriveProvider.useCallback[navigateToFolder]"], [
        clearSelection
    ]);
    // View
    const setViewMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[setViewMode]": (mode)=>{
            setViewModeState(mode);
        }
    }["DriveProvider.useCallback[setViewMode]"], []);
    const setSorting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[setSorting]": (newSortBy, order)=>{
            setSortByState(newSortBy);
            setSortOrderState(order);
        }
    }["DriveProvider.useCallback[setSorting]"], []);
    // Search & Filter
    const setSearchFilter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[setSearchFilter]": (filter)=>{
            setSearchFilterState(filter);
        }
    }["DriveProvider.useCallback[setSearchFilter]"], []);
    // Share
    const shareFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[shareFiles]": async (fileIds, settings)=>{
            setFiles({
                "DriveProvider.useCallback[shareFiles]": (prev)=>prev.map({
                        "DriveProvider.useCallback[shareFiles]": (file)=>fileIds.includes(file.id) ? {
                                ...file,
                                isShared: true,
                                modifiedAt: new Date()
                            } : file
                    }["DriveProvider.useCallback[shareFiles]"])
            }["DriveProvider.useCallback[shareFiles]"]);
        }
    }["DriveProvider.useCallback[shareFiles]"], []);
    // Refresh
    const refreshDrive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DriveProvider.useCallback[refreshDrive]": async ()=>{
            setIsLoading(true);
            // Simulate API call
            setTimeout({
                "DriveProvider.useCallback[refreshDrive]": ()=>{
                    setIsLoading(false);
                }
            }["DriveProvider.useCallback[refreshDrive]"], 1000);
        }
    }["DriveProvider.useCallback[refreshDrive]"], []);
    const value = {
        files,
        folders,
        selectedFiles,
        currentFolderId,
        viewMode,
        sortBy,
        sortOrder,
        searchFilter,
        uploadQueue,
        storageQuota,
        isLoading,
        uploadFiles,
        deleteFiles,
        renameFile,
        moveFiles,
        downloadFiles,
        starFile,
        createFolder,
        deleteFolder,
        renameFolder,
        selectFile,
        selectMultipleFiles,
        clearSelection,
        selectAll,
        navigateToFolder,
        setViewMode,
        setSorting,
        setSearchFilter,
        shareFiles,
        refreshDrive
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DriveContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx",
        lineNumber: 293,
        columnNumber: 10
    }, this);
}
_s(DriveProvider, "nrt5KgcJm7587zufueC1n1yMrhw=");
_c = DriveProvider;
function useDrive() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(DriveContext);
    if (context === undefined) {
        throw new Error('useDrive must be used within a DriveProvider');
    }
    return context;
}
_s1(useDrive, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "DriveProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/contexts/projects-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProjectsProvider",
    ()=>ProjectsProvider,
    "useProjects",
    ()=>useProjects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-projects-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
// ===========================
// CONTEXT
// ===========================
const ProjectsContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function ProjectsProvider({ children }) {
    _s();
    // State
    const [projects, setProjects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockProjects"]);
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockTasks"]);
    const [teamMembers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockTeamMembers"]);
    const [milestones, setMilestones] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockMilestones"]);
    const [activities, setActivities] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockActivities"]);
    const [comments, setComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockComments"]);
    const [aiInsights, setAIInsights] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockAIInsights"]);
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockNotifications"]);
    const [savedViews, setSavedViews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockSavedViews"]);
    const [expenses, setExpenses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [projectDocuments, setProjectDocuments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // Selections
    const [selectedProjectId, setSelectedProjectId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedTaskId, setSelectedTaskId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedView, setSelectedView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dashboard");
    // Filters
    const [projectFilters, setProjectFiltersState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [taskFilters, setTaskFiltersState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    // View Preferences
    const [viewPreferences, setViewPreferences] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        userId: "user-1",
        defaultView: "board",
        sidebarCollapsed: false,
        density: "comfortable",
        showCompletedTasks: false,
        sortOrder: "asc"
    });
    // ===========================
    // DERIVED STATE
    // ===========================
    const selectedProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProjectsProvider.useMemo[selectedProject]": ()=>{
            return selectedProjectId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(selectedProjectId) || null : null;
        }
    }["ProjectsProvider.useMemo[selectedProject]"], [
        selectedProjectId
    ]);
    const selectedTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProjectsProvider.useMemo[selectedTask]": ()=>{
            return selectedTaskId ? tasks.find({
                "ProjectsProvider.useMemo[selectedTask]": (t)=>t.id === selectedTaskId
            }["ProjectsProvider.useMemo[selectedTask]"]) || null : null;
        }
    }["ProjectsProvider.useMemo[selectedTask]"], [
        selectedTaskId,
        tasks
    ]);
    // ===========================
    // FILTERED DATA
    // ===========================
    const filteredProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProjectsProvider.useMemo[filteredProjects]": ()=>{
            let result = [
                ...projects
            ];
            if (projectFilters.status?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredProjects]": (p)=>projectFilters.status.includes(p.status)
                }["ProjectsProvider.useMemo[filteredProjects]"]);
            }
            if (projectFilters.priority?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredProjects]": (p)=>projectFilters.priority.includes(p.priority)
                }["ProjectsProvider.useMemo[filteredProjects]"]);
            }
            if (projectFilters.members?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredProjects]": (p)=>projectFilters.members.some({
                            "ProjectsProvider.useMemo[filteredProjects]": (memberId)=>p.teamMembers.includes(memberId)
                        }["ProjectsProvider.useMemo[filteredProjects]"])
                }["ProjectsProvider.useMemo[filteredProjects]"]);
            }
            if (projectFilters.tags?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredProjects]": (p)=>projectFilters.tags.some({
                            "ProjectsProvider.useMemo[filteredProjects]": (tag)=>p.tags.includes(tag)
                        }["ProjectsProvider.useMemo[filteredProjects]"])
                }["ProjectsProvider.useMemo[filteredProjects]"]);
            }
            if (projectFilters.searchQuery) {
                const query = projectFilters.searchQuery.toLowerCase();
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredProjects]": (p)=>p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.tags.some({
                            "ProjectsProvider.useMemo[filteredProjects]": (tag)=>tag.toLowerCase().includes(query)
                        }["ProjectsProvider.useMemo[filteredProjects]"])
                }["ProjectsProvider.useMemo[filteredProjects]"]);
            }
            return result;
        }
    }["ProjectsProvider.useMemo[filteredProjects]"], [
        projects,
        projectFilters
    ]);
    const filteredTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProjectsProvider.useMemo[filteredTasks]": ()=>{
            let result = [
                ...tasks
            ];
            if (selectedProjectId) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>t.projectId === selectedProjectId
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            if (taskFilters.status?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>taskFilters.status.includes(t.status)
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            if (taskFilters.priority?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>taskFilters.priority.includes(t.priority)
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            if (taskFilters.assignees?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>taskFilters.assignees.some({
                            "ProjectsProvider.useMemo[filteredTasks]": (assigneeId)=>t.assigneeIds.includes(assigneeId)
                        }["ProjectsProvider.useMemo[filteredTasks]"])
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            if (taskFilters.tags?.length) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>taskFilters.tags.some({
                            "ProjectsProvider.useMemo[filteredTasks]": (tag)=>t.tags.includes(tag)
                        }["ProjectsProvider.useMemo[filteredTasks]"])
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            if (taskFilters.isOverdue) {
                const now = new Date();
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>t.dueDate && new Date(t.dueDate) < now && t.status !== "completed"
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            if (!viewPreferences.showCompletedTasks) {
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>t.status !== "completed"
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            if (taskFilters.searchQuery) {
                const query = taskFilters.searchQuery.toLowerCase();
                result = result.filter({
                    "ProjectsProvider.useMemo[filteredTasks]": (t)=>t.title.toLowerCase().includes(query) || t.description?.toLowerCase().includes(query) || t.tags.some({
                            "ProjectsProvider.useMemo[filteredTasks]": (tag)=>tag.toLowerCase().includes(query)
                        }["ProjectsProvider.useMemo[filteredTasks]"])
                }["ProjectsProvider.useMemo[filteredTasks]"]);
            }
            return result;
        }
    }["ProjectsProvider.useMemo[filteredTasks]"], [
        tasks,
        selectedProjectId,
        taskFilters,
        viewPreferences.showCompletedTasks
    ]);
    const activeProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProjectsProvider.useMemo[activeProjects]": ()=>{
            return projects.filter({
                "ProjectsProvider.useMemo[activeProjects]": (p)=>p.status === "active"
            }["ProjectsProvider.useMemo[activeProjects]"]);
        }
    }["ProjectsProvider.useMemo[activeProjects]"], [
        projects
    ]);
    const recentProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProjectsProvider.useMemo[recentProjects]": ()=>{
            return [
                ...projects
            ].sort({
                "ProjectsProvider.useMemo[recentProjects]": (a, b)=>new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            }["ProjectsProvider.useMemo[recentProjects]"]).slice(0, 5);
        }
    }["ProjectsProvider.useMemo[recentProjects]"], [
        projects
    ]);
    const favoriteProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProjectsProvider.useMemo[favoriteProjects]": ()=>{
            // In a real app, this would be based on user favorites
            return projects.filter({
                "ProjectsProvider.useMemo[favoriteProjects]": (p)=>p.priority === "urgent" || p.priority === "high"
            }["ProjectsProvider.useMemo[favoriteProjects]"]).slice(0, 5);
        }
    }["ProjectsProvider.useMemo[favoriteProjects]"], [
        projects
    ]);
    // ===========================
    // PROJECT ACTIONS
    // ===========================
    const selectProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[selectProject]": (projectId)=>{
            setSelectedProjectId(projectId);
            setSelectedTaskId(null); // Clear task selection when changing projects
        }
    }["ProjectsProvider.useCallback[selectProject]"], []);
    const createProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[createProject]": (project)=>{
            const newProject = {
                id: `proj-${Date.now()}`,
                name: project.name || "New Project",
                description: project.description || "",
                status: project.status || "planning",
                priority: project.priority || "medium",
                visibility: project.visibility || "team",
                startDate: project.startDate || new Date(),
                endDate: project.endDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
                createdAt: new Date(),
                updatedAt: new Date(),
                ownerId: "user-1",
                teamMembers: project.teamMembers || [
                    "user-1"
                ],
                progress: 0,
                completedTasks: 0,
                totalTasks: 0,
                tags: project.tags || [],
                settings: project.settings || {
                    defaultView: "board",
                    enableTimeTracking: true,
                    enableBudgetTracking: true,
                    enableClientAccess: false,
                    autoArchiveCompletedTasks: true,
                    notifications: {
                        emailNotifications: true,
                        slackNotifications: false,
                        taskAssignments: true,
                        statusChanges: true,
                        comments: true,
                        deadlines: true,
                        budgetAlerts: true
                    },
                    workflowStages: [
                        {
                            id: "1",
                            name: "To Do",
                            color: "#94a3b8",
                            order: 1
                        },
                        {
                            id: "2",
                            name: "In Progress",
                            color: "#3b82f6",
                            order: 2
                        },
                        {
                            id: "3",
                            name: "Done",
                            color: "#10b981",
                            order: 3
                        }
                    ]
                },
                ...project
            };
            setProjects({
                "ProjectsProvider.useCallback[createProject]": (prev)=>[
                        newProject,
                        ...prev
                    ]
            }["ProjectsProvider.useCallback[createProject]"]);
            return newProject;
        }
    }["ProjectsProvider.useCallback[createProject]"], []);
    const updateProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[updateProject]": (projectId, updates)=>{
            setProjects({
                "ProjectsProvider.useCallback[updateProject]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[updateProject]": (p)=>p.id === projectId ? {
                                ...p,
                                ...updates,
                                updatedAt: new Date()
                            } : p
                    }["ProjectsProvider.useCallback[updateProject]"])
            }["ProjectsProvider.useCallback[updateProject]"]);
        }
    }["ProjectsProvider.useCallback[updateProject]"], []);
    const deleteProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[deleteProject]": (projectId)=>{
            setProjects({
                "ProjectsProvider.useCallback[deleteProject]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[deleteProject]": (p)=>p.id !== projectId
                    }["ProjectsProvider.useCallback[deleteProject]"])
            }["ProjectsProvider.useCallback[deleteProject]"]);
            setTasks({
                "ProjectsProvider.useCallback[deleteProject]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[deleteProject]": (t)=>t.projectId !== projectId
                    }["ProjectsProvider.useCallback[deleteProject]"])
            }["ProjectsProvider.useCallback[deleteProject]"]);
            setMilestones({
                "ProjectsProvider.useCallback[deleteProject]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[deleteProject]": (m)=>m.projectId !== projectId
                    }["ProjectsProvider.useCallback[deleteProject]"])
            }["ProjectsProvider.useCallback[deleteProject]"]);
            if (selectedProjectId === projectId) {
                setSelectedProjectId(null);
            }
        }
    }["ProjectsProvider.useCallback[deleteProject]"], [
        selectedProjectId
    ]);
    const duplicateProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[duplicateProject]": (projectId)=>{
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(projectId);
            if (project) {
                const duplicated = createProject({
                    ...project,
                    name: `${project.name} (Copy)`,
                    progress: 0,
                    completedTasks: 0
                });
                // Duplicate tasks
                const projectTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTasksByProjectId"])(projectId);
                projectTasks.forEach({
                    "ProjectsProvider.useCallback[duplicateProject]": (task)=>{
                        createTask({
                            ...task,
                            projectId: duplicated.id,
                            status: "backlog",
                            progress: 0,
                            completedAt: undefined
                        });
                    }
                }["ProjectsProvider.useCallback[duplicateProject]"]);
            }
        }
    }["ProjectsProvider.useCallback[duplicateProject]"], []);
    const archiveProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[archiveProject]": (projectId)=>{
            updateProject(projectId, {
                status: "archived"
            });
        }
    }["ProjectsProvider.useCallback[archiveProject]"], [
        updateProject
    ]);
    // ===========================
    // TASK ACTIONS
    // ===========================
    const selectTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[selectTask]": (taskId)=>{
            setSelectedTaskId(taskId);
        }
    }["ProjectsProvider.useCallback[selectTask]"], []);
    const createTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[createTask]": (task)=>{
            const newTask = {
                id: `task-${Date.now()}`,
                projectId: task.projectId || selectedProjectId || "",
                title: task.title || "New Task",
                status: task.status || "backlog",
                priority: task.priority || "medium",
                assigneeIds: task.assigneeIds || [],
                reporterId: "user-1",
                createdAt: new Date(),
                updatedAt: new Date(),
                progress: 0,
                tags: task.tags || [],
                commentCount: 0,
                attachmentCount: 0,
                ...task
            };
            setTasks({
                "ProjectsProvider.useCallback[createTask]": (prev)=>[
                        newTask,
                        ...prev
                    ]
            }["ProjectsProvider.useCallback[createTask]"]);
            // Update project task count
            if (newTask.projectId) {
                updateProject(newTask.projectId, {
                    totalTasks: ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(newTask.projectId)?.totalTasks || 0) + 1
                });
            }
            return newTask;
        }
    }["ProjectsProvider.useCallback[createTask]"], [
        selectedProjectId,
        updateProject
    ]);
    const updateTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[updateTask]": (taskId, updates)=>{
            setTasks({
                "ProjectsProvider.useCallback[updateTask]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[updateTask]": (t)=>t.id === taskId ? {
                                ...t,
                                ...updates,
                                updatedAt: new Date()
                            } : t
                    }["ProjectsProvider.useCallback[updateTask]"])
            }["ProjectsProvider.useCallback[updateTask]"]);
        }
    }["ProjectsProvider.useCallback[updateTask]"], []);
    const deleteTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[deleteTask]": (taskId)=>{
            const task = tasks.find({
                "ProjectsProvider.useCallback[deleteTask].task": (t)=>t.id === taskId
            }["ProjectsProvider.useCallback[deleteTask].task"]);
            setTasks({
                "ProjectsProvider.useCallback[deleteTask]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[deleteTask]": (t)=>t.id !== taskId
                    }["ProjectsProvider.useCallback[deleteTask]"])
            }["ProjectsProvider.useCallback[deleteTask]"]);
            if (task?.projectId) {
                const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(task.projectId);
                if (project) {
                    updateProject(task.projectId, {
                        totalTasks: project.totalTasks - 1,
                        completedTasks: task.status === "completed" ? project.completedTasks - 1 : project.completedTasks
                    });
                }
            }
            if (selectedTaskId === taskId) {
                setSelectedTaskId(null);
            }
        }
    }["ProjectsProvider.useCallback[deleteTask]"], [
        tasks,
        selectedTaskId,
        updateProject
    ]);
    const moveTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[moveTask]": (taskId, newStatus)=>{
            const task = tasks.find({
                "ProjectsProvider.useCallback[moveTask].task": (t)=>t.id === taskId
            }["ProjectsProvider.useCallback[moveTask].task"]);
            const wasCompleted = task?.status === "completed";
            const isCompleted = newStatus === "completed";
            updateTask(taskId, {
                status: newStatus,
                completedAt: isCompleted ? new Date() : undefined,
                progress: isCompleted ? 100 : task?.progress
            });
            // Update project completion count
            if (task?.projectId && wasCompleted !== isCompleted) {
                const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(task.projectId);
                if (project) {
                    const newCompletedCount = isCompleted ? project.completedTasks + 1 : project.completedTasks - 1;
                    updateProject(task.projectId, {
                        completedTasks: newCompletedCount,
                        progress: Math.round(newCompletedCount / project.totalTasks * 100)
                    });
                }
            }
        }
    }["ProjectsProvider.useCallback[moveTask]"], [
        tasks,
        updateTask,
        updateProject
    ]);
    const assignTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[assignTask]": (taskId, assigneeIds)=>{
            updateTask(taskId, {
                assigneeIds
            });
        }
    }["ProjectsProvider.useCallback[assignTask]"], [
        updateTask
    ]);
    // ===========================
    // SUBTASK ACTIONS
    // ===========================
    const addSubtask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[addSubtask]": (parentTaskId, subtask)=>{
            const parentTask = tasks.find({
                "ProjectsProvider.useCallback[addSubtask].parentTask": (t)=>t.id === parentTaskId
            }["ProjectsProvider.useCallback[addSubtask].parentTask"]);
            if (!parentTask) {
                throw new Error("Parent task not found");
            }
            const newSubtask = {
                id: `subtask-${Date.now()}`,
                projectId: parentTask.projectId,
                title: subtask.title || "New Subtask",
                status: subtask.status || "todo",
                priority: subtask.priority || parentTask.priority,
                assigneeIds: subtask.assigneeIds || [],
                reporterId: "user-1",
                createdAt: new Date(),
                updatedAt: new Date(),
                progress: 0,
                tags: subtask.tags || [],
                commentCount: 0,
                attachmentCount: 0,
                parentTaskId: parentTaskId,
                ...subtask
            };
            setTasks({
                "ProjectsProvider.useCallback[addSubtask]": (prev)=>[
                        ...prev,
                        newSubtask
                    ]
            }["ProjectsProvider.useCallback[addSubtask]"]);
            // Update parent task's subtasks array
            const currentSubtasks = parentTask.subtasks || [];
            updateTask(parentTaskId, {
                subtasks: [
                    ...currentSubtasks,
                    newSubtask.id
                ]
            });
            return newSubtask;
        }
    }["ProjectsProvider.useCallback[addSubtask]"], [
        tasks,
        updateTask
    ]);
    const updateSubtask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[updateSubtask]": (taskId, updates)=>{
            updateTask(taskId, updates);
            // If status changed to completed, check if we should update parent progress
            const subtask = tasks.find({
                "ProjectsProvider.useCallback[updateSubtask].subtask": (t)=>t.id === taskId
            }["ProjectsProvider.useCallback[updateSubtask].subtask"]);
            if (subtask?.parentTaskId && updates.status === "completed") {
                const parentTask = tasks.find({
                    "ProjectsProvider.useCallback[updateSubtask].parentTask": (t)=>t.id === subtask.parentTaskId
                }["ProjectsProvider.useCallback[updateSubtask].parentTask"]);
                if (parentTask?.subtasks) {
                    const allSubtasks = tasks.filter({
                        "ProjectsProvider.useCallback[updateSubtask].allSubtasks": (t)=>parentTask.subtasks?.includes(t.id)
                    }["ProjectsProvider.useCallback[updateSubtask].allSubtasks"]);
                    const completedCount = allSubtasks.filter({
                        "ProjectsProvider.useCallback[updateSubtask]": (t)=>t.id === taskId || t.status === "completed"
                    }["ProjectsProvider.useCallback[updateSubtask]"]).length;
                    const newProgress = Math.round(completedCount / allSubtasks.length * 100);
                    updateTask(subtask.parentTaskId, {
                        progress: newProgress
                    });
                }
            }
        }
    }["ProjectsProvider.useCallback[updateSubtask]"], [
        tasks,
        updateTask
    ]);
    const deleteSubtask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[deleteSubtask]": (subtaskId)=>{
            const subtask = tasks.find({
                "ProjectsProvider.useCallback[deleteSubtask].subtask": (t)=>t.id === subtaskId
            }["ProjectsProvider.useCallback[deleteSubtask].subtask"]);
            if (subtask?.parentTaskId) {
                const parentTask = tasks.find({
                    "ProjectsProvider.useCallback[deleteSubtask].parentTask": (t)=>t.id === subtask.parentTaskId
                }["ProjectsProvider.useCallback[deleteSubtask].parentTask"]);
                if (parentTask?.subtasks) {
                    updateTask(subtask.parentTaskId, {
                        subtasks: parentTask.subtasks.filter({
                            "ProjectsProvider.useCallback[deleteSubtask]": (id)=>id !== subtaskId
                        }["ProjectsProvider.useCallback[deleteSubtask]"])
                    });
                }
            }
            deleteTask(subtaskId);
        }
    }["ProjectsProvider.useCallback[deleteSubtask]"], [
        tasks,
        updateTask,
        deleteTask
    ]);
    const reorderSubtasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[reorderSubtasks]": (parentTaskId, subtaskIds)=>{
            updateTask(parentTaskId, {
                subtasks: subtaskIds
            });
        }
    }["ProjectsProvider.useCallback[reorderSubtasks]"], [
        updateTask
    ]);
    const getSubtasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getSubtasks]": (parentTaskId)=>{
            return tasks.filter({
                "ProjectsProvider.useCallback[getSubtasks]": (t)=>t.parentTaskId === parentTaskId
            }["ProjectsProvider.useCallback[getSubtasks]"]);
        }
    }["ProjectsProvider.useCallback[getSubtasks]"], [
        tasks
    ]);
    // ===========================
    // TEAM ACTIONS
    // ===========================
    const addTeamMember = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[addTeamMember]": (projectId, memberId)=>{
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(projectId);
            if (project && !project.teamMembers.includes(memberId)) {
                updateProject(projectId, {
                    teamMembers: [
                        ...project.teamMembers,
                        memberId
                    ]
                });
            }
        }
    }["ProjectsProvider.useCallback[addTeamMember]"], [
        updateProject
    ]);
    const removeTeamMember = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[removeTeamMember]": (projectId, memberId)=>{
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(projectId);
            if (project) {
                updateProject(projectId, {
                    teamMembers: project.teamMembers.filter({
                        "ProjectsProvider.useCallback[removeTeamMember]": (id)=>id !== memberId
                    }["ProjectsProvider.useCallback[removeTeamMember]"])
                });
            }
        }
    }["ProjectsProvider.useCallback[removeTeamMember]"], [
        updateProject
    ]);
    // ===========================
    // COMMENT ACTIONS
    // ===========================
    const addComment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[addComment]": (comment)=>{
            const newComment = {
                id: `comment-${Date.now()}`,
                projectId: comment.projectId || selectedProjectId || "",
                content: comment.content || "",
                authorId: "user-1",
                createdAt: new Date(),
                ...comment
            };
            setComments({
                "ProjectsProvider.useCallback[addComment]": (prev)=>[
                        newComment,
                        ...prev
                    ]
            }["ProjectsProvider.useCallback[addComment]"]);
            // Update comment count on task
            if (newComment.taskId) {
                const task = tasks.find({
                    "ProjectsProvider.useCallback[addComment].task": (t)=>t.id === newComment.taskId
                }["ProjectsProvider.useCallback[addComment].task"]);
                if (task) {
                    updateTask(newComment.taskId, {
                        commentCount: task.commentCount + 1
                    });
                }
            }
            return newComment;
        }
    }["ProjectsProvider.useCallback[addComment]"], [
        selectedProjectId,
        tasks,
        updateTask
    ]);
    const updateComment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[updateComment]": (commentId, content)=>{
            setComments({
                "ProjectsProvider.useCallback[updateComment]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[updateComment]": (c)=>c.id === commentId ? {
                                ...c,
                                content,
                                updatedAt: new Date(),
                                editHistory: [
                                    ...c.editHistory || [],
                                    {
                                        content: c.content,
                                        editedAt: new Date()
                                    }
                                ]
                            } : c
                    }["ProjectsProvider.useCallback[updateComment]"])
            }["ProjectsProvider.useCallback[updateComment]"]);
        }
    }["ProjectsProvider.useCallback[updateComment]"], []);
    const deleteComment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[deleteComment]": (commentId)=>{
            const comment = comments.find({
                "ProjectsProvider.useCallback[deleteComment].comment": (c)=>c.id === commentId
            }["ProjectsProvider.useCallback[deleteComment].comment"]);
            setComments({
                "ProjectsProvider.useCallback[deleteComment]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[deleteComment]": (c)=>c.id !== commentId
                    }["ProjectsProvider.useCallback[deleteComment]"])
            }["ProjectsProvider.useCallback[deleteComment]"]);
            // Update comment count on task
            if (comment?.taskId) {
                const task = tasks.find({
                    "ProjectsProvider.useCallback[deleteComment].task": (t)=>t.id === comment.taskId
                }["ProjectsProvider.useCallback[deleteComment].task"]);
                if (task) {
                    updateTask(comment.taskId, {
                        commentCount: Math.max(0, task.commentCount - 1)
                    });
                }
            }
        }
    }["ProjectsProvider.useCallback[deleteComment]"], [
        comments,
        tasks,
        updateTask
    ]);
    const addReaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[addReaction]": (commentId, emoji, userId)=>{
            setComments({
                "ProjectsProvider.useCallback[addReaction]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[addReaction]": (c)=>c.id === commentId ? {
                                ...c,
                                reactions: [
                                    ...c.reactions || [],
                                    {
                                        emoji,
                                        userId,
                                        createdAt: new Date()
                                    }
                                ]
                            } : c
                    }["ProjectsProvider.useCallback[addReaction]"])
            }["ProjectsProvider.useCallback[addReaction]"]);
        }
    }["ProjectsProvider.useCallback[addReaction]"], []);
    const removeReaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[removeReaction]": (commentId, emoji, userId)=>{
            setComments({
                "ProjectsProvider.useCallback[removeReaction]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[removeReaction]": (c)=>c.id === commentId ? {
                                ...c,
                                reactions: (c.reactions || []).filter({
                                    "ProjectsProvider.useCallback[removeReaction]": (r)=>!(r.emoji === emoji && r.userId === userId)
                                }["ProjectsProvider.useCallback[removeReaction]"])
                            } : c
                    }["ProjectsProvider.useCallback[removeReaction]"])
            }["ProjectsProvider.useCallback[removeReaction]"]);
        }
    }["ProjectsProvider.useCallback[removeReaction]"], []);
    // ===========================
    // EXPENSE ACTIONS
    // ===========================
    const addExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[addExpense]": (expense)=>{
            const newExpense = {
                id: `expense-${Date.now()}`,
                projectId: expense.projectId || selectedProjectId || "",
                amount: expense.amount || 0,
                currency: expense.currency || "USD",
                description: expense.description || "",
                date: expense.date || new Date(),
                submittedBy: "user-1",
                status: "pending",
                billable: expense.billable ?? true,
                createdAt: new Date(),
                ...expense
            };
            setExpenses({
                "ProjectsProvider.useCallback[addExpense]": (prev)=>[
                        newExpense,
                        ...prev
                    ]
            }["ProjectsProvider.useCallback[addExpense]"]);
            // Update project budget spent
            if (newExpense.projectId && newExpense.status === "approved") {
                const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(newExpense.projectId);
                if (project?.budget) {
                    updateProject(newExpense.projectId, {
                        budget: {
                            ...project.budget,
                            spent: project.budget.spent + newExpense.amount,
                            remaining: project.budget.remaining - newExpense.amount,
                            isOverBudget: project.budget.spent + newExpense.amount > project.budget.total
                        }
                    });
                }
            }
            return newExpense;
        }
    }["ProjectsProvider.useCallback[addExpense]"], [
        selectedProjectId,
        updateProject
    ]);
    const updateExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[updateExpense]": (expenseId, updates)=>{
            setExpenses({
                "ProjectsProvider.useCallback[updateExpense]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[updateExpense]": (e)=>e.id === expenseId ? {
                                ...e,
                                ...updates
                            } : e
                    }["ProjectsProvider.useCallback[updateExpense]"])
            }["ProjectsProvider.useCallback[updateExpense]"]);
        }
    }["ProjectsProvider.useCallback[updateExpense]"], []);
    const deleteExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[deleteExpense]": (expenseId)=>{
            const expense = expenses.find({
                "ProjectsProvider.useCallback[deleteExpense].expense": (e)=>e.id === expenseId
            }["ProjectsProvider.useCallback[deleteExpense].expense"]);
            // If expense was approved, adjust budget
            if (expense?.status === "approved" && expense.projectId) {
                const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(expense.projectId);
                if (project?.budget) {
                    updateProject(expense.projectId, {
                        budget: {
                            ...project.budget,
                            spent: project.budget.spent - expense.amount,
                            remaining: project.budget.remaining + expense.amount,
                            isOverBudget: project.budget.spent - expense.amount > project.budget.total
                        }
                    });
                }
            }
            setExpenses({
                "ProjectsProvider.useCallback[deleteExpense]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[deleteExpense]": (e)=>e.id !== expenseId
                    }["ProjectsProvider.useCallback[deleteExpense]"])
            }["ProjectsProvider.useCallback[deleteExpense]"]);
        }
    }["ProjectsProvider.useCallback[deleteExpense]"], [
        expenses,
        updateProject
    ]);
    const approveExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[approveExpense]": (expenseId, approverId)=>{
            const expense = expenses.find({
                "ProjectsProvider.useCallback[approveExpense].expense": (e)=>e.id === expenseId
            }["ProjectsProvider.useCallback[approveExpense].expense"]);
            if (expense) {
                updateExpense(expenseId, {
                    status: "approved",
                    approvedBy: approverId
                });
                // Update project budget
                const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProjectById"])(expense.projectId);
                if (project?.budget && expense.status !== "approved") {
                    updateProject(expense.projectId, {
                        budget: {
                            ...project.budget,
                            spent: project.budget.spent + expense.amount,
                            remaining: project.budget.remaining - expense.amount,
                            isOverBudget: project.budget.spent + expense.amount > project.budget.total,
                            lastUpdated: new Date()
                        }
                    });
                }
            }
        }
    }["ProjectsProvider.useCallback[approveExpense]"], [
        expenses,
        updateExpense,
        updateProject
    ]);
    const rejectExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[rejectExpense]": (expenseId, approverId, reason)=>{
            updateExpense(expenseId, {
                status: "rejected",
                approvedBy: approverId
            });
            // Could add rejection reason to metadata in a real app
            if (reason) {
                // Add to activity log or notification
                console.log(`Expense ${expenseId} rejected: ${reason}`);
            }
        }
    }["ProjectsProvider.useCallback[rejectExpense]"], [
        updateExpense
    ]);
    const getProjectExpenses = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getProjectExpenses]": (projectId)=>{
            return expenses.filter({
                "ProjectsProvider.useCallback[getProjectExpenses]": (e)=>e.projectId === projectId
            }["ProjectsProvider.useCallback[getProjectExpenses]"]);
        }
    }["ProjectsProvider.useCallback[getProjectExpenses]"], [
        expenses
    ]);
    // ===========================
    // FILE ACTIONS
    // ===========================
    const attachFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[attachFile]": (file)=>{
            const newFile = {
                id: `file-${Date.now()}`,
                projectId: file.projectId || selectedProjectId || "",
                name: file.name || "Untitled",
                type: file.type || "unknown",
                size: file.size || 0,
                url: file.url || "",
                uploadedBy: "user-1",
                uploadedAt: new Date(),
                version: 1,
                ...file
            };
            setProjectDocuments({
                "ProjectsProvider.useCallback[attachFile]": (prev)=>[
                        newFile,
                        ...prev
                    ]
            }["ProjectsProvider.useCallback[attachFile]"]);
            // Update attachment count on task if taskId provided
            if (file.taskId) {
                const task = tasks.find({
                    "ProjectsProvider.useCallback[attachFile].task": (t)=>t.id === file.taskId
                }["ProjectsProvider.useCallback[attachFile].task"]);
                if (task) {
                    updateTask(file.taskId, {
                        attachmentCount: task.attachmentCount + 1
                    });
                }
            }
            return newFile;
        }
    }["ProjectsProvider.useCallback[attachFile]"], [
        selectedProjectId,
        tasks,
        updateTask
    ]);
    const updateFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[updateFile]": (fileId, updates)=>{
            setProjectDocuments({
                "ProjectsProvider.useCallback[updateFile]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[updateFile]": (f)=>f.id === fileId ? {
                                ...f,
                                ...updates
                            } : f
                    }["ProjectsProvider.useCallback[updateFile]"])
            }["ProjectsProvider.useCallback[updateFile]"]);
        }
    }["ProjectsProvider.useCallback[updateFile]"], []);
    const removeFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[removeFile]": (fileId)=>{
            const file = projectDocuments.find({
                "ProjectsProvider.useCallback[removeFile].file": (f)=>f.id === fileId
            }["ProjectsProvider.useCallback[removeFile].file"]);
            setProjectDocuments({
                "ProjectsProvider.useCallback[removeFile]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[removeFile]": (f)=>f.id !== fileId
                    }["ProjectsProvider.useCallback[removeFile]"])
            }["ProjectsProvider.useCallback[removeFile]"]);
            // Update attachment count on task
            if (file?.taskId) {
                const task = tasks.find({
                    "ProjectsProvider.useCallback[removeFile].task": (t)=>t.id === file.taskId
                }["ProjectsProvider.useCallback[removeFile].task"]);
                if (task) {
                    updateTask(file.taskId, {
                        attachmentCount: Math.max(0, task.attachmentCount - 1)
                    });
                }
            }
        }
    }["ProjectsProvider.useCallback[removeFile]"], [
        projectDocuments,
        tasks,
        updateTask
    ]);
    const getProjectFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getProjectFiles]": (projectId)=>{
            return projectDocuments.filter({
                "ProjectsProvider.useCallback[getProjectFiles]": (f)=>f.projectId === projectId
            }["ProjectsProvider.useCallback[getProjectFiles]"]);
        }
    }["ProjectsProvider.useCallback[getProjectFiles]"], [
        projectDocuments
    ]);
    const getTaskFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getTaskFiles]": (taskId)=>{
            return projectDocuments.filter({
                "ProjectsProvider.useCallback[getTaskFiles]": (f)=>f.taskId === taskId
            }["ProjectsProvider.useCallback[getTaskFiles]"]);
        }
    }["ProjectsProvider.useCallback[getTaskFiles]"], [
        projectDocuments
    ]);
    // ===========================
    // DEPENDENCY ACTIONS
    // ===========================
    const addDependency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[addDependency]": (taskId, dependsOnTaskId, type = "blocks")=>{
            const task = tasks.find({
                "ProjectsProvider.useCallback[addDependency].task": (t)=>t.id === taskId
            }["ProjectsProvider.useCallback[addDependency].task"]);
            if (!task) return;
            const newDependency = {
                taskId: dependsOnTaskId,
                type
            };
            const currentDependencies = task.dependencies || [];
            // Check if dependency already exists
            const exists = currentDependencies.some({
                "ProjectsProvider.useCallback[addDependency].exists": (d)=>d.taskId === dependsOnTaskId && d.type === type
            }["ProjectsProvider.useCallback[addDependency].exists"]);
            if (!exists) {
                updateTask(taskId, {
                    dependencies: [
                        ...currentDependencies,
                        newDependency
                    ]
                });
            }
        }
    }["ProjectsProvider.useCallback[addDependency]"], [
        tasks,
        updateTask
    ]);
    const removeDependency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[removeDependency]": (taskId, dependsOnTaskId)=>{
            const task = tasks.find({
                "ProjectsProvider.useCallback[removeDependency].task": (t)=>t.id === taskId
            }["ProjectsProvider.useCallback[removeDependency].task"]);
            if (!task?.dependencies) return;
            updateTask(taskId, {
                dependencies: task.dependencies.filter({
                    "ProjectsProvider.useCallback[removeDependency]": (d)=>d.taskId !== dependsOnTaskId
                }["ProjectsProvider.useCallback[removeDependency]"])
            });
        }
    }["ProjectsProvider.useCallback[removeDependency]"], [
        tasks,
        updateTask
    ]);
    const getDependencies = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getDependencies]": (taskId)=>{
            const task = tasks.find({
                "ProjectsProvider.useCallback[getDependencies].task": (t)=>t.id === taskId
            }["ProjectsProvider.useCallback[getDependencies].task"]);
            return task?.dependencies || [];
        }
    }["ProjectsProvider.useCallback[getDependencies]"], [
        tasks
    ]);
    const getBlockedTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getBlockedTasks]": (taskId)=>{
            return tasks.filter({
                "ProjectsProvider.useCallback[getBlockedTasks]": (t)=>t.dependencies?.some({
                        "ProjectsProvider.useCallback[getBlockedTasks]": (d)=>d.taskId === taskId && d.type === "blocked-by"
                    }["ProjectsProvider.useCallback[getBlockedTasks]"])
            }["ProjectsProvider.useCallback[getBlockedTasks]"]);
        }
    }["ProjectsProvider.useCallback[getBlockedTasks]"], [
        tasks
    ]);
    // ===========================
    // MILESTONE ACTIONS
    // ===========================
    const createMilestone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[createMilestone]": (milestone)=>{
            const newMilestone = {
                id: `milestone-${Date.now()}`,
                projectId: milestone.projectId || selectedProjectId || "",
                name: milestone.name || "New Milestone",
                dueDate: milestone.dueDate || new Date(),
                status: "upcoming",
                progress: 0,
                createdAt: new Date(),
                updatedAt: new Date(),
                createdBy: "user-1",
                ...milestone
            };
            setMilestones({
                "ProjectsProvider.useCallback[createMilestone]": (prev)=>[
                        newMilestone,
                        ...prev
                    ]
            }["ProjectsProvider.useCallback[createMilestone]"]);
            return newMilestone;
        }
    }["ProjectsProvider.useCallback[createMilestone]"], [
        selectedProjectId
    ]);
    const updateMilestone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[updateMilestone]": (milestoneId, updates)=>{
            setMilestones({
                "ProjectsProvider.useCallback[updateMilestone]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[updateMilestone]": (m)=>m.id === milestoneId ? {
                                ...m,
                                ...updates,
                                updatedAt: new Date()
                            } : m
                    }["ProjectsProvider.useCallback[updateMilestone]"])
            }["ProjectsProvider.useCallback[updateMilestone]"]);
        }
    }["ProjectsProvider.useCallback[updateMilestone]"], []);
    const deleteMilestone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[deleteMilestone]": (milestoneId)=>{
            setMilestones({
                "ProjectsProvider.useCallback[deleteMilestone]": (prev)=>prev.filter({
                        "ProjectsProvider.useCallback[deleteMilestone]": (m)=>m.id !== milestoneId
                    }["ProjectsProvider.useCallback[deleteMilestone]"])
            }["ProjectsProvider.useCallback[deleteMilestone]"]);
        }
    }["ProjectsProvider.useCallback[deleteMilestone]"], []);
    // ===========================
    // FILTER & VIEW ACTIONS
    // ===========================
    const setProjectFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[setProjectFilters]": (filters)=>{
            setProjectFiltersState({
                "ProjectsProvider.useCallback[setProjectFilters]": (prev)=>({
                        ...prev,
                        ...filters
                    })
            }["ProjectsProvider.useCallback[setProjectFilters]"]);
        }
    }["ProjectsProvider.useCallback[setProjectFilters]"], []);
    const setTaskFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[setTaskFilters]": (filters)=>{
            setTaskFiltersState({
                "ProjectsProvider.useCallback[setTaskFilters]": (prev)=>({
                        ...prev,
                        ...filters
                    })
            }["ProjectsProvider.useCallback[setTaskFilters]"]);
        }
    }["ProjectsProvider.useCallback[setTaskFilters]"], []);
    const clearFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[clearFilters]": ()=>{
            setProjectFiltersState({});
            setTaskFiltersState({});
        }
    }["ProjectsProvider.useCallback[clearFilters]"], []);
    const setView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[setView]": (view)=>{
            setSelectedView(view);
        }
    }["ProjectsProvider.useCallback[setView]"], []);
    const saveView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[saveView]": (view)=>{
            const newView = {
                id: `view-${Date.now()}`,
                name: view.name || "New View",
                type: view.type || "task",
                filters: view.filters || {},
                createdBy: "user-1",
                createdAt: new Date(),
                ...view
            };
            setSavedViews({
                "ProjectsProvider.useCallback[saveView]": (prev)=>[
                        newView,
                        ...prev
                    ]
            }["ProjectsProvider.useCallback[saveView]"]);
            return newView;
        }
    }["ProjectsProvider.useCallback[saveView]"], []);
    const loadView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[loadView]": (viewId)=>{
            const view = savedViews.find({
                "ProjectsProvider.useCallback[loadView].view": (v)=>v.id === viewId
            }["ProjectsProvider.useCallback[loadView].view"]);
            if (view) {
                if (view.type === "project") {
                    setProjectFiltersState(view.filters);
                } else {
                    setTaskFiltersState(view.filters);
                }
            }
        }
    }["ProjectsProvider.useCallback[loadView]"], [
        savedViews
    ]);
    // ===========================
    // NOTIFICATION ACTIONS
    // ===========================
    const markNotificationRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[markNotificationRead]": (notificationId)=>{
            setNotifications({
                "ProjectsProvider.useCallback[markNotificationRead]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[markNotificationRead]": (n)=>n.id === notificationId ? {
                                ...n,
                                read: true,
                                readAt: new Date()
                            } : n
                    }["ProjectsProvider.useCallback[markNotificationRead]"])
            }["ProjectsProvider.useCallback[markNotificationRead]"]);
        }
    }["ProjectsProvider.useCallback[markNotificationRead]"], []);
    const markAllNotificationsRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[markAllNotificationsRead]": ()=>{
            setNotifications({
                "ProjectsProvider.useCallback[markAllNotificationsRead]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[markAllNotificationsRead]": (n)=>({
                                ...n,
                                read: true,
                                readAt: new Date()
                            })
                    }["ProjectsProvider.useCallback[markAllNotificationsRead]"])
            }["ProjectsProvider.useCallback[markAllNotificationsRead]"]);
        }
    }["ProjectsProvider.useCallback[markAllNotificationsRead]"], []);
    const dismissInsight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[dismissInsight]": (insightId)=>{
            setAIInsights({
                "ProjectsProvider.useCallback[dismissInsight]": (prev)=>prev.map({
                        "ProjectsProvider.useCallback[dismissInsight]": (i)=>i.id === insightId ? {
                                ...i,
                                dismissed: true,
                                dismissedAt: new Date(),
                                dismissedBy: "user-1"
                            } : i
                    }["ProjectsProvider.useCallback[dismissInsight]"])
            }["ProjectsProvider.useCallback[dismissInsight]"]);
        }
    }["ProjectsProvider.useCallback[dismissInsight]"], []);
    // ===========================
    // GETTER FUNCTIONS
    // ===========================
    const getProjectAnalytics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getProjectAnalytics]": (projectId)=>{
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockProjectAnalytics"][projectId];
        }
    }["ProjectsProvider.useCallback[getProjectAnalytics]"], []);
    const getProjectTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getProjectTasks]": (projectId)=>{
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTasksByProjectId"])(projectId);
        }
    }["ProjectsProvider.useCallback[getProjectTasks]"], []);
    const getProjectMilestones = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getProjectMilestones]": (projectId)=>{
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMilestonesByProjectId"])(projectId);
        }
    }["ProjectsProvider.useCallback[getProjectMilestones]"], []);
    const getProjectActivities = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getProjectActivities]": (projectId)=>{
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getActivitiesByProjectId"])(projectId);
        }
    }["ProjectsProvider.useCallback[getProjectActivities]"], []);
    const getTaskComments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getTaskComments]": (taskId)=>{
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCommentsByTaskId"])(taskId);
        }
    }["ProjectsProvider.useCallback[getTaskComments]"], []);
    const getUnreadNotifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getUnreadNotifications]": ()=>{
            return notifications.filter({
                "ProjectsProvider.useCallback[getUnreadNotifications]": (n)=>!n.read
            }["ProjectsProvider.useCallback[getUnreadNotifications]"]);
        }
    }["ProjectsProvider.useCallback[getUnreadNotifications]"], [
        notifications
    ]);
    const getProjectInsights = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectsProvider.useCallback[getProjectInsights]": (projectId)=>{
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAIInsightsByProjectId"])(projectId).filter({
                "ProjectsProvider.useCallback[getProjectInsights]": (i)=>!i.dismissed
            }["ProjectsProvider.useCallback[getProjectInsights]"]);
        }
    }["ProjectsProvider.useCallback[getProjectInsights]"], []);
    // ===========================
    // CONTEXT VALUE
    // ===========================
    const value = {
        // State
        projects,
        tasks,
        teamMembers,
        milestones,
        activities,
        comments,
        aiInsights,
        notifications,
        savedViews,
        expenses,
        projectDocuments,
        // Selections
        selectedProject,
        selectedTask,
        selectedView,
        // Filters
        projectFilters,
        taskFilters,
        // View preferences
        viewPreferences,
        // Project actions
        selectProject,
        createProject,
        updateProject,
        deleteProject,
        duplicateProject,
        archiveProject,
        // Task actions
        selectTask,
        createTask,
        updateTask,
        deleteTask,
        moveTask,
        assignTask,
        // Subtask actions
        addSubtask,
        updateSubtask,
        deleteSubtask,
        reorderSubtasks,
        getSubtasks,
        // Team actions
        addTeamMember,
        removeTeamMember,
        // Comment actions
        addComment,
        updateComment,
        deleteComment,
        addReaction,
        removeReaction,
        // Expense actions
        addExpense,
        updateExpense,
        deleteExpense,
        approveExpense,
        rejectExpense,
        getProjectExpenses,
        // File actions
        attachFile,
        updateFile,
        removeFile,
        getProjectFiles,
        getTaskFiles,
        // Dependency actions
        addDependency,
        removeDependency,
        getDependencies,
        getBlockedTasks,
        // Milestone actions
        createMilestone,
        updateMilestone,
        deleteMilestone,
        // Filter & view actions
        setProjectFilters,
        setTaskFilters,
        clearFilters,
        setView,
        saveView,
        loadView,
        // Notification actions
        markNotificationRead,
        markAllNotificationsRead,
        dismissInsight,
        // Getters
        getProjectAnalytics,
        getProjectTasks,
        getProjectMilestones,
        getProjectActivities,
        getTaskComments,
        getUnreadNotifications,
        getProjectInsights,
        // Computed values
        filteredProjects,
        filteredTasks,
        activeProjects,
        recentProjects,
        favoriteProjects
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProjectsContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/contexts/projects-context.tsx",
        lineNumber: 1218,
        columnNumber: 5
    }, this);
}
_s(ProjectsProvider, "DPGZpHoTj4AF2WkPv5SFmU6JmU4=");
_c = ProjectsProvider;
function useProjects() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ProjectsContext);
    if (!context) {
        throw new Error("useProjects must be used within a ProjectsProvider");
    }
    return context;
}
_s1(useProjects, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ProjectsProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/hooks/use-drag-drop.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDragDrop",
    ()=>useDragDrop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function useDragDrop() {
    _s();
    const [draggedFile, setDraggedFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dropTarget, setDropTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleDragStart = (e, file)=>{
        setDraggedFile(file);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', file.id);
    };
    const handleDragOver = (e, folderId)=>{
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDropTarget(folderId);
    };
    const handleDragLeave = ()=>{
        setDropTarget(null);
    };
    const handleDrop = (e, targetFolderId, onMove)=>{
        e.preventDefault();
        if (draggedFile && draggedFile.folderId !== targetFolderId) {
            onMove([
                draggedFile.id
            ], targetFolderId);
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success('File moved', {
                description: `"${draggedFile.name}" moved successfully`
            });
        }
        setDraggedFile(null);
        setDropTarget(null);
    };
    return {
        draggedFile,
        dropTarget,
        handleDragStart,
        handleDragOver,
        handleDragLeave,
        handleDrop
    };
}
_s(useDragDrop, "lI9CZjMiVEavjpqRNeIqJ8VJuLI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/sidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/chat-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$conversation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/chat-conversation.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$prompt$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/prompt-input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$edit$2d$message$2d$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/edit-message-dialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$drive$2d$main$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/drive-main-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$projects$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/projects-panel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$projects$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/contexts/projects-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/generative-ui-renderer.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
// Available AI models for branching and regeneration
const availableModels = [
    {
        id: "gemini-2.0-flash-exp",
        name: "Gemini 2.0 Flash"
    },
    {
        id: "gpt-4o",
        name: "GPT-4o"
    },
    {
        id: "claude-3.5-sonnet",
        name: "Claude 3.5 Sonnet"
    },
    {
        id: "llama-3.2",
        name: "Llama 3.2"
    }
];
function Home() {
    _s();
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("chat");
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dark");
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [webSearchEnabled, setWebSearchEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isRecording, setIsRecording] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialMessages"]);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("ready");
    const [streamingMessageId, setStreamingMessageId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedModel, setSelectedModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("gemini-2.0-flash-exp");
    const [branches, setBranches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentBranchId, setCurrentBranchId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [messageVersionIndices, setMessageVersionIndices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [showDebug, setShowDebug] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Edit message state
    const [editingMessage, setEditingMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            setMounted(true);
            const savedTheme = localStorage.getItem("theme");
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
            setTheme(initialTheme);
            document.documentElement.classList.toggle("dark", initialTheme === "dark");
        }
    }["Home.useEffect"], []);
    const toggleTheme = ()=>{
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.documentElement.classList.toggle("dark", newTheme === "dark");
    };
    const handleVoiceInput = ()=>{
        setIsRecording(!isRecording);
    };
    // Mock streaming function for demo/fallback
    const streamMockResponse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[streamMockResponse]": async (messageId, userContent)=>{
            setStatus("streaming");
            setStreamingMessageId(messageId);
            console.log("[mock] starting mock stream for", messageId, "prompt:", userContent);
            // Select a random mock response with UI components
            const mockResponse = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockGenerativeResponses"][Math.floor(Math.random() * __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockGenerativeResponses"].length)];
            // Simulate streaming by adding content character by character
            let currentContent = "";
            const chunkSize = 15 // Characters per chunk
            ;
            const delay = 50 // ms between chunks
            ;
            for(let i = 0; i < mockResponse.length; i += chunkSize){
                currentContent = mockResponse.substring(0, i + chunkSize);
                // Update message with streamed content
                setMessages({
                    "Home.useCallback[streamMockResponse]": (prev)=>prev.map({
                            "Home.useCallback[streamMockResponse]": (msg)=>{
                                if (msg.versions.some({
                                    "Home.useCallback[streamMockResponse]": (v)=>v.id === messageId
                                }["Home.useCallback[streamMockResponse]"])) {
                                    // Check if content has UI components
                                    const uiComponents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasUIComponents"])(currentContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractUIComponents"])(currentContent) : undefined;
                                    const textContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasUIComponents"])(currentContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractTextContent"])(currentContent) : currentContent;
                                    return {
                                        ...msg,
                                        versions: msg.versions.map({
                                            "Home.useCallback[streamMockResponse]": (v)=>v.id === messageId ? {
                                                    ...v,
                                                    content: textContent,
                                                    uiComponents,
                                                    hasUI: !!uiComponents && uiComponents.length > 0
                                                } : v
                                        }["Home.useCallback[streamMockResponse]"])
                                    };
                                }
                                return msg;
                            }
                        }["Home.useCallback[streamMockResponse]"])
                }["Home.useCallback[streamMockResponse]"]);
                // Wait before next chunk
                await new Promise({
                    "Home.useCallback[streamMockResponse]": (resolve)=>setTimeout(resolve, delay)
                }["Home.useCallback[streamMockResponse]"]);
            }
            setStatus("ready");
            setStreamingMessageId(null);
            console.log("[mock] finished mock stream for", messageId);
        }
    }["Home.useCallback[streamMockResponse]"], []);
    // Real API streaming function
    const streamAIResponse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[streamAIResponse]": async (messageId, userContent)=>{
            setStatus("streaming");
            setStreamingMessageId(messageId);
            try {
                // Convert chat messages to API format
                const apiMessages = messages.map({
                    "Home.useCallback[streamAIResponse].apiMessages": (msg)=>({
                            role: msg.from === "user" ? "user" : "assistant",
                            content: msg.versions[0]?.content || ""
                        })
                }["Home.useCallback[streamAIResponse].apiMessages"]);
                // Add the new user message
                apiMessages.push({
                    role: "user",
                    content: userContent
                });
                const response = await fetch("/api/chat", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        messages: apiMessages,
                        model: selectedModel
                    })
                });
                if (!response.ok) {
                    throw new Error("Failed to get AI response");
                }
                // Check if response is plain text (error message) or streaming
                const contentType = response.headers.get("content-type");
                if (contentType?.includes("text/plain")) {
                    // Handle plain text response
                    const textResponse = await response.text();
                    console.log("API returned plain text, length:", textResponse.length);
                    // Check if it's an error message
                    if (textResponse === "QUOTA_EXCEEDED" || textResponse.length < 200 && (textResponse.includes("quota") || textResponse.includes("exceeded") || textResponse.includes("API Error"))) {
                        console.log("API quota/error detected, using mock response");
                        await streamMockResponse(messageId, userContent);
                        return;
                    }
                    // It's a valid response with UI components, parse it
                    console.log("Plain text response contains UI markers:", textResponse.includes('<<<UI:'));
                    const uiComponents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasUIComponents"])(textResponse) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractUIComponents"])(textResponse) : undefined;
                    const textContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasUIComponents"])(textResponse) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractTextContent"])(textResponse) : textResponse;
                    if (uiComponents && uiComponents.length > 0) {
                        console.log(`[plain-text] Found ${uiComponents.length} UI components:`, uiComponents.map({
                            "Home.useCallback[streamAIResponse]": (c)=>c.type
                        }["Home.useCallback[streamAIResponse]"]));
                    }
                    setMessages({
                        "Home.useCallback[streamAIResponse]": (prev)=>prev.map({
                                "Home.useCallback[streamAIResponse]": (msg)=>{
                                    if (msg.versions.some({
                                        "Home.useCallback[streamAIResponse]": (v)=>v.id === messageId
                                    }["Home.useCallback[streamAIResponse]"])) {
                                        return {
                                            ...msg,
                                            versions: msg.versions.map({
                                                "Home.useCallback[streamAIResponse]": (v)=>v.id === messageId ? {
                                                        ...v,
                                                        content: textContent,
                                                        uiComponents,
                                                        hasUI: !!uiComponents && uiComponents.length > 0
                                                    } : v
                                            }["Home.useCallback[streamAIResponse]"])
                                        };
                                    }
                                    return msg;
                                }
                            }["Home.useCallback[streamAIResponse]"])
                    }["Home.useCallback[streamAIResponse]"]);
                    setStatus("ready");
                    setStreamingMessageId(null);
                    return;
                }
                const reader = response.body?.getReader();
                const decoder = new TextDecoder();
                let fullContent = "";
                if (reader) {
                    while(true){
                        const { done, value } = await reader.read();
                        if (done) break;
                        const chunk = decoder.decode(value, {
                            stream: true
                        });
                        fullContent += chunk;
                        console.log('[streaming] Chunk received, length:', chunk.length);
                        console.log('[streaming] Full content length:', fullContent.length);
                        console.log('[streaming] Has UI markers:', fullContent.includes('<<<UI:'));
                        // Update message with streamed content
                        setMessages({
                            "Home.useCallback[streamAIResponse]": (prev)=>prev.map({
                                    "Home.useCallback[streamAIResponse]": (msg)=>{
                                        if (msg.versions.some({
                                            "Home.useCallback[streamAIResponse]": (v)=>v.id === messageId
                                        }["Home.useCallback[streamAIResponse]"])) {
                                            // Check if content has UI components
                                            const uiComponents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasUIComponents"])(fullContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractUIComponents"])(fullContent) : undefined;
                                            const textContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasUIComponents"])(fullContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractTextContent"])(fullContent) : fullContent;
                                            if (uiComponents && uiComponents.length > 0) {
                                                console.log(`[streaming] Found ${uiComponents.length} UI components:`, uiComponents.map({
                                                    "Home.useCallback[streamAIResponse]": (c)=>c.type
                                                }["Home.useCallback[streamAIResponse]"]));
                                            }
                                            return {
                                                ...msg,
                                                versions: msg.versions.map({
                                                    "Home.useCallback[streamAIResponse]": (v)=>v.id === messageId ? {
                                                            ...v,
                                                            content: textContent,
                                                            uiComponents,
                                                            hasUI: !!uiComponents && uiComponents.length > 0
                                                        } : v
                                                }["Home.useCallback[streamAIResponse]"])
                                            };
                                        }
                                        return msg;
                                    }
                                }["Home.useCallback[streamAIResponse]"])
                        }["Home.useCallback[streamAIResponse]"]);
                    }
                }
                setStatus("ready");
                setStreamingMessageId(null);
            } catch (error) {
                console.error("Error streaming AI response:", error);
                // If it's a quota/API error, fall back to mock response
                if (error?.message?.includes("quota") || error?.message?.includes("exceeded") || error?.statusCode === 429) {
                    console.log("API error, using mock response as fallback");
                    await streamMockResponse(messageId, userContent);
                    return;
                }
                setStatus("error");
                setStreamingMessageId(null);
                // Update message with error
                setMessages({
                    "Home.useCallback[streamAIResponse]": (prev)=>prev.map({
                            "Home.useCallback[streamAIResponse]": (msg)=>{
                                if (msg.versions.some({
                                    "Home.useCallback[streamAIResponse]": (v)=>v.id === messageId
                                }["Home.useCallback[streamAIResponse]"])) {
                                    return {
                                        ...msg,
                                        versions: msg.versions.map({
                                            "Home.useCallback[streamAIResponse]": (v)=>v.id === messageId ? {
                                                    ...v,
                                                    content: "Sorry, I encountered an error. Please try again."
                                                } : v
                                        }["Home.useCallback[streamAIResponse]"])
                                    };
                                }
                                return msg;
                            }
                        }["Home.useCallback[streamAIResponse]"])
                }["Home.useCallback[streamAIResponse]"]);
            }
        }
    }["Home.useCallback[streamAIResponse]"], [
        messages,
        selectedModel,
        streamMockResponse
    ]);
    const addUserMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[addUserMessage]": (content)=>{
            const userMessage = {
                key: `user-${Date.now()}`,
                from: "user",
                versions: [
                    {
                        id: `user-${Date.now()}`,
                        content
                    }
                ]
            };
            setMessages({
                "Home.useCallback[addUserMessage]": (prev)=>[
                        ...prev,
                        userMessage
                    ]
            }["Home.useCallback[addUserMessage]"]);
            // Create empty assistant message for streaming
            const assistantMessageId = `assistant-${Date.now()}`;
            // Randomly include enhanced features for demonstration (mock data)
            const includeExtras = Math.random() > 0.5;
            const assistantMessage = {
                key: `assistant-${Date.now()}`,
                from: "assistant",
                versions: [
                    {
                        id: assistantMessageId,
                        content: "",
                        modelUsed: selectedModel
                    }
                ],
                // Add mock sources, reasoning, and tools randomly for demo
                ...includeExtras && {
                    sources: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockSources"],
                    reasoning: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockReasoning"],
                    tools: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockTools"]
                }
            };
            setMessages({
                "Home.useCallback[addUserMessage]": (prev)=>[
                        ...prev,
                        assistantMessage
                    ]
            }["Home.useCallback[addUserMessage]"]);
            console.log("created assistant message", assistantMessageId);
            // Stream real AI response
            streamAIResponse(assistantMessageId, content);
        }
    }["Home.useCallback[addUserMessage]"], [
        streamAIResponse,
        selectedModel
    ]);
    const handleSend = ()=>{
        if (message.trim() && status !== "streaming") {
            setStatus("submitted");
            addUserMessage(message);
            setMessage("");
        }
    };
    const handleSuggestionClick = (suggestion)=>{
        if (status !== "streaming") {
            setStatus("submitted");
            addUserMessage(suggestion);
        }
    };
    // Handle copying message content
    const handleCopy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleCopy]": (content)=>{
            navigator.clipboard.writeText(content);
            // Could add a toast notification here
            console.log("Copied to clipboard");
        }
    }["Home.useCallback[handleCopy]"], []);
    // Handle branching from a message
    const handleBranch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleBranch]": (messageKey, model)=>{
            // Find the index of the message where we're branching from
            const messageIndex = messages.findIndex({
                "Home.useCallback[handleBranch].messageIndex": (msg)=>msg.key === messageKey
            }["Home.useCallback[handleBranch].messageIndex"]);
            if (messageIndex === -1) return;
            // Create a new branch with messages up to and including the branch point
            const branchMessages = messages.slice(0, messageIndex + 1);
            const newBranch = {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                name: `Branch from message ${messageIndex + 1}${model ? ` (${availableModels.find({
                    "Home.useCallback[handleBranch]": (m)=>m.id === model
                }["Home.useCallback[handleBranch]"])?.name})` : ""}`,
                createdAt: Date.now(),
                branchedFromMessageKey: messageKey,
                messages: branchMessages
            };
            setBranches({
                "Home.useCallback[handleBranch]": (prev)=>[
                        ...prev,
                        newBranch
                    ]
            }["Home.useCallback[handleBranch]"]);
            // Switch to the new branch
            setCurrentBranchId(newBranch.id);
            setMessages(branchMessages);
            // If a specific model was selected, update the current model
            if (model) {
                setSelectedModel(model);
            }
            console.log(`Created branch: ${newBranch.name}`);
        // Could add a toast notification here
        }
    }["Home.useCallback[handleBranch]"], [
        messages
    ]);
    // Handle regenerating an assistant response
    const handleRegenerate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleRegenerate]": (messageKey, model)=>{
            // Find the message to regenerate
            const messageIndex = messages.findIndex({
                "Home.useCallback[handleRegenerate].messageIndex": (msg)=>msg.key === messageKey
            }["Home.useCallback[handleRegenerate].messageIndex"]);
            if (messageIndex === -1) return;
            const targetMessage = messages[messageIndex];
            if (targetMessage.from !== "assistant") return;
            // Update model if specified
            if (model) {
                setSelectedModel(model);
            }
            // Generate new version ID
            const newVersionId = `assistant-${Date.now()}-regenerate`;
            // Get a random response (in real app, this would call the AI)
            const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
            // Add new version to the message
            setMessages({
                "Home.useCallback[handleRegenerate]": (prev)=>prev.map({
                        "Home.useCallback[handleRegenerate]": (msg)=>{
                            if (msg.key === messageKey) {
                                return {
                                    ...msg,
                                    versions: [
                                        ...msg.versions,
                                        {
                                            id: newVersionId,
                                            content: "",
                                            createdAt: Date.now(),
                                            modelUsed: model || selectedModel
                                        }
                                    ]
                                };
                            }
                            return msg;
                        }
                    }["Home.useCallback[handleRegenerate]"])
            }["Home.useCallback[handleRegenerate]"]);
            // Update the current version index to show the new version
            setMessageVersionIndices({
                "Home.useCallback[handleRegenerate]": (prev)=>({
                        ...prev,
                        [messageKey]: targetMessage.versions.length
                    })
            }["Home.useCallback[handleRegenerate]"]);
            // Find the previous user message to re-send for regeneration
            let userPrompt = "";
            for(let i = messageIndex - 1; i >= 0; i--){
                if (messages[i].from === "user") {
                    userPrompt = messages[i].versions[0]?.content || "";
                    break;
                }
            }
            // Stream the new response
            if (userPrompt) {
                streamAIResponse(newVersionId, userPrompt);
            }
        }
    }["Home.useCallback[handleRegenerate]"], [
        messages,
        selectedModel,
        streamAIResponse
    ]);
    // Handle editing a message
    const handleEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleEdit]": (messageKey, versionId)=>{
            const message = messages.find({
                "Home.useCallback[handleEdit].message": (msg)=>msg.key === messageKey
            }["Home.useCallback[handleEdit].message"]);
            if (!message) return;
            const version = message.versions.find({
                "Home.useCallback[handleEdit].version": (v)=>v.id === versionId
            }["Home.useCallback[handleEdit].version"]);
            if (!version) return;
            setEditingMessage({
                messageKey,
                versionId,
                content: version.content,
                from: message.from
            });
        }
    }["Home.useCallback[handleEdit]"], [
        messages
    ]);
    const handleSaveEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleSaveEdit]": (newContent)=>{
            if (!editingMessage) return;
            const { messageKey } = editingMessage;
            // Create a new version with the edited content
            const newVersionId = `${editingMessage.from}-${Date.now()}-edit`;
            setMessages({
                "Home.useCallback[handleSaveEdit]": (prev)=>prev.map({
                        "Home.useCallback[handleSaveEdit]": (msg)=>{
                            if (msg.key === messageKey) {
                                return {
                                    ...msg,
                                    versions: [
                                        ...msg.versions,
                                        {
                                            id: newVersionId,
                                            content: newContent,
                                            createdAt: Date.now()
                                        }
                                    ]
                                };
                            }
                            return msg;
                        }
                    }["Home.useCallback[handleSaveEdit]"])
            }["Home.useCallback[handleSaveEdit]"]);
            // Update the current version index to show the new version
            setMessageVersionIndices({
                "Home.useCallback[handleSaveEdit]": (prev)=>({
                        ...prev,
                        [messageKey]: messages.find({
                            "Home.useCallback[handleSaveEdit]": (m)=>m.key === messageKey
                        }["Home.useCallback[handleSaveEdit]"])?.versions.length || 0
                    })
            }["Home.useCallback[handleSaveEdit]"]);
            setEditingMessage(null);
        }
    }["Home.useCallback[handleSaveEdit]"], [
        editingMessage,
        messages
    ]);
    if (!mounted) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$projects$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProjectsProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DriveProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-screen bg-background transition-colors",
                children: [
                    sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        onToggleSidebar: ()=>setSidebarOpen(false),
                        onOpenDrive: ()=>setViewMode("drive"),
                        onOpenProjects: ()=>setViewMode("projects"),
                        onNewChat: ()=>setViewMode("chat"),
                        viewMode: viewMode,
                        theme: theme,
                        onToggleTheme: toggleTheme
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                        lineNumber: 513,
                        columnNumber: 13
                    }, this),
                    !sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setSidebarOpen(true),
                        className: "fixed left-4 top-4 z-50 p-2 hover:bg-accent rounded",
                        title: "Open sidebar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                            className: "w-5 h-5 text-muted-foreground"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                            lineNumber: 530,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                        lineNumber: 525,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col",
                        children: [
                            viewMode === "chat" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    messages.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$conversation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        messages: messages,
                                        isStreaming: status === "streaming",
                                        onCopy: handleCopy,
                                        onBranch: handleBranch,
                                        onRegenerate: handleRegenerate,
                                        onEdit: handleEdit,
                                        availableModels: availableModels
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                        lineNumber: 540,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        onSuggestionClick: handleSuggestionClick
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                        lineNumber: 550,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$prompt$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        value: message,
                                        onChange: setMessage,
                                        onSend: handleSend,
                                        disabled: status === "streaming",
                                        webSearchEnabled: webSearchEnabled,
                                        onWebSearchToggle: ()=>setWebSearchEnabled(!webSearchEnabled),
                                        isRecording: isRecording,
                                        onVoiceToggle: handleVoiceInput,
                                        selectedModel: selectedModel,
                                        onModelChange: setSelectedModel
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                        lineNumber: 554,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true) : viewMode === "drive" ? /* Drive Content Area */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$drive$2d$main$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DriveMainArea"], {}, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 569,
                                columnNumber: 13
                            }, this) : /* Projects Content Area */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$projects$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProjectsPanel"], {}, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 572,
                                columnNumber: 13
                            }, this),
                            editingMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$edit$2d$message$2d$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                isOpen: !!editingMessage,
                                initialContent: editingMessage.content,
                                from: editingMessage.from,
                                onClose: ()=>setEditingMessage(null),
                                onSave: handleSaveEdit
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 577,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                        lineNumber: 534,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed left-4 bottom-24 z-50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowDebug((s)=>!s),
                                className: "px-3 py-2 rounded bg-muted text-sm border border-border",
                                children: showDebug ? "Hide Debug" : "Show Debug"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 589,
                                columnNumber: 11
                            }, this),
                            showDebug && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 max-h-64 w-96 overflow-auto bg-card border border-border p-2 rounded text-xs",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                    className: "whitespace-pre-wrap",
                                    children: JSON.stringify(messages.slice(-3), null, 2)
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                    lineNumber: 597,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 596,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                        lineNumber: 588,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                lineNumber: 511,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
            lineNumber: 510,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
        lineNumber: 509,
        columnNumber: 5
    }, this);
}
_s(Home, "z+V8cL5zbHESXJj41i3GsruNTQU=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_STHASI-T3_STHASI_src_d3ca3f4a._.js.map