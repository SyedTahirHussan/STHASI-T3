module.exports = [
"[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DriveProvider",
    ()=>DriveProvider,
    "useDrive",
    ()=>useDrive
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-drive-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/nanoid/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$drive$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/drive-utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const DriveContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function DriveProvider({ children }) {
    const [files, setFiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockFiles"]);
    const [folders, setFolders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockFolders"]);
    const [selectedFiles, setSelectedFiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentFolderId, setCurrentFolderId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [viewMode, setViewModeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('grid');
    const [sortBy, setSortByState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('date');
    const [sortOrder, setSortOrderState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('desc');
    const [searchFilter, setSearchFilterState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [uploadQueue, setUploadQueue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [storageQuota, setStorageQuota] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$drive$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockStorageQuota"]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // File operations
    const uploadFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (filesToUpload, folderId)=>{
        setIsLoading(true);
        const newFiles = [];
        const progressItems = [];
        for (const file of filesToUpload){
            const fileId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
            const extension = file.name.split('.').pop() || '';
            const fileType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$drive$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFileType"])(extension);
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
        setTimeout(()=>{
            setFiles((prev)=>[
                    ...newFiles,
                    ...prev
                ]);
            setUploadQueue([]);
            setStorageQuota((prev)=>({
                    ...prev,
                    used: prev.used + newFiles.reduce((sum, f)=>sum + f.size, 0)
                }));
            setIsLoading(false);
        }, 2000);
    }, [
        currentFolderId
    ]);
    const deleteFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (fileIds)=>{
        setIsLoading(true);
        // Calculate freed space
        const deletedFiles = files.filter((f)=>fileIds.includes(f.id));
        const freedSpace = deletedFiles.reduce((sum, f)=>sum + f.size, 0);
        setFiles((prev)=>prev.filter((file)=>!fileIds.includes(file.id)));
        setSelectedFiles([]);
        setStorageQuota((prev)=>({
                ...prev,
                used: Math.max(0, prev.used - freedSpace)
            }));
        setIsLoading(false);
    }, [
        files
    ]);
    const renameFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (fileId, newName)=>{
        setFiles((prev)=>prev.map((file)=>file.id === fileId ? {
                    ...file,
                    name: newName,
                    modifiedAt: new Date()
                } : file));
    }, []);
    const moveFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (fileIds, targetFolderId)=>{
        setFiles((prev)=>prev.map((file)=>fileIds.includes(file.id) ? {
                    ...file,
                    folderId: targetFolderId,
                    modifiedAt: new Date()
                } : file));
        setSelectedFiles([]);
    }, []);
    const downloadFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (fileIds)=>{
        // Mock download - in real app would trigger actual downloads
        console.log('Downloading files:', fileIds);
        // Update access time
        setFiles((prev)=>prev.map((file)=>fileIds.includes(file.id) ? {
                    ...file,
                    accessedAt: new Date()
                } : file));
    }, []);
    const starFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (fileId, starred)=>{
        setFiles((prev)=>prev.map((file)=>file.id === fileId ? {
                    ...file,
                    isStarred: starred,
                    modifiedAt: new Date()
                } : file));
    }, []);
    // Folder operations
    const createFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (name, parentId)=>{
        const newFolder = {
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
            name,
            parentId: parentId || currentFolderId,
            isShared: false,
            createdAt: new Date(),
            modifiedAt: new Date(),
            fileCount: 0,
            size: 0
        };
        setFolders((prev)=>[
                ...prev,
                newFolder
            ]);
    }, [
        currentFolderId
    ]);
    const deleteFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (folderId)=>{
        // Delete folder and all files in it
        const filesToDelete = files.filter((f)=>f.folderId === folderId);
        const freedSpace = filesToDelete.reduce((sum, f)=>sum + f.size, 0);
        setFolders((prev)=>prev.filter((folder)=>folder.id !== folderId));
        setFiles((prev)=>prev.filter((file)=>file.folderId !== folderId));
        setStorageQuota((prev)=>({
                ...prev,
                used: Math.max(0, prev.used - freedSpace)
            }));
    }, [
        files
    ]);
    const renameFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (folderId, newName)=>{
        setFolders((prev)=>prev.map((folder)=>folder.id === folderId ? {
                    ...folder,
                    name: newName,
                    modifiedAt: new Date()
                } : folder));
    }, []);
    // Selection
    const selectFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((fileId)=>{
        setSelectedFiles((prev)=>{
            if (prev.includes(fileId)) {
                return prev.filter((id)=>id !== fileId);
            }
            return [
                ...prev,
                fileId
            ];
        });
    }, []);
    const selectMultipleFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((fileIds)=>{
        setSelectedFiles(fileIds);
    }, []);
    const clearSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setSelectedFiles([]);
    }, []);
    const selectAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const currentFiles = files.filter((f)=>f.folderId === currentFolderId);
        setSelectedFiles(currentFiles.map((f)=>f.id));
    }, [
        files,
        currentFolderId
    ]);
    // Navigation
    const navigateToFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((folderId)=>{
        setCurrentFolderId(folderId);
        clearSelection();
    }, [
        clearSelection
    ]);
    // View
    const setViewMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((mode)=>{
        setViewModeState(mode);
    }, []);
    const setSorting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((newSortBy, order)=>{
        setSortByState(newSortBy);
        setSortOrderState(order);
    }, []);
    // Search & Filter
    const setSearchFilter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((filter)=>{
        setSearchFilterState(filter);
    }, []);
    // Share
    const shareFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (fileIds, settings)=>{
        setFiles((prev)=>prev.map((file)=>fileIds.includes(file.id) ? {
                    ...file,
                    isShared: true,
                    modifiedAt: new Date()
                } : file));
    }, []);
    // Refresh
    const refreshDrive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        setIsLoading(true);
        // Simulate API call
        setTimeout(()=>{
            setIsLoading(false);
        }, 1000);
    }, []);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DriveContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx",
        lineNumber: 293,
        columnNumber: 10
    }, this);
}
function useDrive() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(DriveContext);
    if (context === undefined) {
        throw new Error('useDrive must be used within a DriveProvider');
    }
    return context;
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/contexts/projects-context.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProjectsProvider",
    ()=>ProjectsProvider,
    "useProjects",
    ()=>useProjects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-projects-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
// ===========================
// CONTEXT
// ===========================
const ProjectsContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function ProjectsProvider({ children }) {
    // State
    const [projects, setProjects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockProjects"]);
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTasks"]);
    const [teamMembers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTeamMembers"]);
    const [milestones, setMilestones] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockMilestones"]);
    const [activities, setActivities] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockActivities"]);
    const [comments, setComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockComments"]);
    const [aiInsights, setAIInsights] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockAIInsights"]);
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockNotifications"]);
    const [savedViews, setSavedViews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockSavedViews"]);
    const [expenses, setExpenses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [projectDocuments, setProjectDocuments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    // Selections
    const [selectedProjectId, setSelectedProjectId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedTaskId, setSelectedTaskId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedView, setSelectedView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("dashboard");
    // Filters
    const [projectFilters, setProjectFiltersState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [taskFilters, setTaskFiltersState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    // View Preferences
    const [viewPreferences, setViewPreferences] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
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
    const selectedProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        return selectedProjectId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(selectedProjectId) || null : null;
    }, [
        selectedProjectId
    ]);
    const selectedTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        return selectedTaskId ? tasks.find((t)=>t.id === selectedTaskId) || null : null;
    }, [
        selectedTaskId,
        tasks
    ]);
    // ===========================
    // FILTERED DATA
    // ===========================
    const filteredProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let result = [
            ...projects
        ];
        if (projectFilters.status?.length) {
            result = result.filter((p)=>projectFilters.status.includes(p.status));
        }
        if (projectFilters.priority?.length) {
            result = result.filter((p)=>projectFilters.priority.includes(p.priority));
        }
        if (projectFilters.members?.length) {
            result = result.filter((p)=>projectFilters.members.some((memberId)=>p.teamMembers.includes(memberId)));
        }
        if (projectFilters.tags?.length) {
            result = result.filter((p)=>projectFilters.tags.some((tag)=>p.tags.includes(tag)));
        }
        if (projectFilters.searchQuery) {
            const query = projectFilters.searchQuery.toLowerCase();
            result = result.filter((p)=>p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.tags.some((tag)=>tag.toLowerCase().includes(query)));
        }
        return result;
    }, [
        projects,
        projectFilters
    ]);
    const filteredTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let result = [
            ...tasks
        ];
        if (selectedProjectId) {
            result = result.filter((t)=>t.projectId === selectedProjectId);
        }
        if (taskFilters.status?.length) {
            result = result.filter((t)=>taskFilters.status.includes(t.status));
        }
        if (taskFilters.priority?.length) {
            result = result.filter((t)=>taskFilters.priority.includes(t.priority));
        }
        if (taskFilters.assignees?.length) {
            result = result.filter((t)=>taskFilters.assignees.some((assigneeId)=>t.assigneeIds.includes(assigneeId)));
        }
        if (taskFilters.tags?.length) {
            result = result.filter((t)=>taskFilters.tags.some((tag)=>t.tags.includes(tag)));
        }
        if (taskFilters.isOverdue) {
            const now = new Date();
            result = result.filter((t)=>t.dueDate && new Date(t.dueDate) < now && t.status !== "completed");
        }
        if (!viewPreferences.showCompletedTasks) {
            result = result.filter((t)=>t.status !== "completed");
        }
        if (taskFilters.searchQuery) {
            const query = taskFilters.searchQuery.toLowerCase();
            result = result.filter((t)=>t.title.toLowerCase().includes(query) || t.description?.toLowerCase().includes(query) || t.tags.some((tag)=>tag.toLowerCase().includes(query)));
        }
        return result;
    }, [
        tasks,
        selectedProjectId,
        taskFilters,
        viewPreferences.showCompletedTasks
    ]);
    const activeProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        return projects.filter((p)=>p.status === "active");
    }, [
        projects
    ]);
    const recentProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        return [
            ...projects
        ].sort((a, b)=>new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 5);
    }, [
        projects
    ]);
    const favoriteProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        // In a real app, this would be based on user favorites
        return projects.filter((p)=>p.priority === "urgent" || p.priority === "high").slice(0, 5);
    }, [
        projects
    ]);
    // ===========================
    // PROJECT ACTIONS
    // ===========================
    const selectProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        setSelectedProjectId(projectId);
        setSelectedTaskId(null); // Clear task selection when changing projects
    }, []);
    const createProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((project)=>{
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
        setProjects((prev)=>[
                newProject,
                ...prev
            ]);
        return newProject;
    }, []);
    const updateProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId, updates)=>{
        setProjects((prev)=>prev.map((p)=>p.id === projectId ? {
                    ...p,
                    ...updates,
                    updatedAt: new Date()
                } : p));
    }, []);
    const deleteProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        setProjects((prev)=>prev.filter((p)=>p.id !== projectId));
        setTasks((prev)=>prev.filter((t)=>t.projectId !== projectId));
        setMilestones((prev)=>prev.filter((m)=>m.projectId !== projectId));
        if (selectedProjectId === projectId) {
            setSelectedProjectId(null);
        }
    }, [
        selectedProjectId
    ]);
    const duplicateProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(projectId);
        if (project) {
            const duplicated = createProject({
                ...project,
                name: `${project.name} (Copy)`,
                progress: 0,
                completedTasks: 0
            });
            // Duplicate tasks
            const projectTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasksByProjectId"])(projectId);
            projectTasks.forEach((task)=>{
                createTask({
                    ...task,
                    projectId: duplicated.id,
                    status: "backlog",
                    progress: 0,
                    completedAt: undefined
                });
            });
        }
    }, []);
    const archiveProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        updateProject(projectId, {
            status: "archived"
        });
    }, [
        updateProject
    ]);
    // ===========================
    // TASK ACTIONS
    // ===========================
    const selectTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId)=>{
        setSelectedTaskId(taskId);
    }, []);
    const createTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((task)=>{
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
        setTasks((prev)=>[
                newTask,
                ...prev
            ]);
        // Update project task count
        if (newTask.projectId) {
            updateProject(newTask.projectId, {
                totalTasks: ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(newTask.projectId)?.totalTasks || 0) + 1
            });
        }
        return newTask;
    }, [
        selectedProjectId,
        updateProject
    ]);
    const updateTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId, updates)=>{
        setTasks((prev)=>prev.map((t)=>t.id === taskId ? {
                    ...t,
                    ...updates,
                    updatedAt: new Date()
                } : t));
    }, []);
    const deleteTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId)=>{
        const task = tasks.find((t)=>t.id === taskId);
        setTasks((prev)=>prev.filter((t)=>t.id !== taskId));
        if (task?.projectId) {
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(task.projectId);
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
    }, [
        tasks,
        selectedTaskId,
        updateProject
    ]);
    const moveTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId, newStatus)=>{
        const task = tasks.find((t)=>t.id === taskId);
        const wasCompleted = task?.status === "completed";
        const isCompleted = newStatus === "completed";
        updateTask(taskId, {
            status: newStatus,
            completedAt: isCompleted ? new Date() : undefined,
            progress: isCompleted ? 100 : task?.progress
        });
        // Update project completion count
        if (task?.projectId && wasCompleted !== isCompleted) {
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(task.projectId);
            if (project) {
                const newCompletedCount = isCompleted ? project.completedTasks + 1 : project.completedTasks - 1;
                updateProject(task.projectId, {
                    completedTasks: newCompletedCount,
                    progress: Math.round(newCompletedCount / project.totalTasks * 100)
                });
            }
        }
    }, [
        tasks,
        updateTask,
        updateProject
    ]);
    const assignTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId, assigneeIds)=>{
        updateTask(taskId, {
            assigneeIds
        });
    }, [
        updateTask
    ]);
    // ===========================
    // SUBTASK ACTIONS
    // ===========================
    const addSubtask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((parentTaskId, subtask)=>{
        const parentTask = tasks.find((t)=>t.id === parentTaskId);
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
        setTasks((prev)=>[
                ...prev,
                newSubtask
            ]);
        // Update parent task's subtasks array
        const currentSubtasks = parentTask.subtasks || [];
        updateTask(parentTaskId, {
            subtasks: [
                ...currentSubtasks,
                newSubtask.id
            ]
        });
        return newSubtask;
    }, [
        tasks,
        updateTask
    ]);
    const updateSubtask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId, updates)=>{
        updateTask(taskId, updates);
        // If status changed to completed, check if we should update parent progress
        const subtask = tasks.find((t)=>t.id === taskId);
        if (subtask?.parentTaskId && updates.status === "completed") {
            const parentTask = tasks.find((t)=>t.id === subtask.parentTaskId);
            if (parentTask?.subtasks) {
                const allSubtasks = tasks.filter((t)=>parentTask.subtasks?.includes(t.id));
                const completedCount = allSubtasks.filter((t)=>t.id === taskId || t.status === "completed").length;
                const newProgress = Math.round(completedCount / allSubtasks.length * 100);
                updateTask(subtask.parentTaskId, {
                    progress: newProgress
                });
            }
        }
    }, [
        tasks,
        updateTask
    ]);
    const deleteSubtask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((subtaskId)=>{
        const subtask = tasks.find((t)=>t.id === subtaskId);
        if (subtask?.parentTaskId) {
            const parentTask = tasks.find((t)=>t.id === subtask.parentTaskId);
            if (parentTask?.subtasks) {
                updateTask(subtask.parentTaskId, {
                    subtasks: parentTask.subtasks.filter((id)=>id !== subtaskId)
                });
            }
        }
        deleteTask(subtaskId);
    }, [
        tasks,
        updateTask,
        deleteTask
    ]);
    const reorderSubtasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((parentTaskId, subtaskIds)=>{
        updateTask(parentTaskId, {
            subtasks: subtaskIds
        });
    }, [
        updateTask
    ]);
    const getSubtasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((parentTaskId)=>{
        return tasks.filter((t)=>t.parentTaskId === parentTaskId);
    }, [
        tasks
    ]);
    // ===========================
    // TEAM ACTIONS
    // ===========================
    const addTeamMember = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId, memberId)=>{
        const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(projectId);
        if (project && !project.teamMembers.includes(memberId)) {
            updateProject(projectId, {
                teamMembers: [
                    ...project.teamMembers,
                    memberId
                ]
            });
        }
    }, [
        updateProject
    ]);
    const removeTeamMember = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId, memberId)=>{
        const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(projectId);
        if (project) {
            updateProject(projectId, {
                teamMembers: project.teamMembers.filter((id)=>id !== memberId)
            });
        }
    }, [
        updateProject
    ]);
    // ===========================
    // COMMENT ACTIONS
    // ===========================
    const addComment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((comment)=>{
        const newComment = {
            id: `comment-${Date.now()}`,
            projectId: comment.projectId || selectedProjectId || "",
            content: comment.content || "",
            authorId: "user-1",
            createdAt: new Date(),
            ...comment
        };
        setComments((prev)=>[
                newComment,
                ...prev
            ]);
        // Update comment count on task
        if (newComment.taskId) {
            const task = tasks.find((t)=>t.id === newComment.taskId);
            if (task) {
                updateTask(newComment.taskId, {
                    commentCount: task.commentCount + 1
                });
            }
        }
        return newComment;
    }, [
        selectedProjectId,
        tasks,
        updateTask
    ]);
    const updateComment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((commentId, content)=>{
        setComments((prev)=>prev.map((c)=>c.id === commentId ? {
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
                } : c));
    }, []);
    const deleteComment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((commentId)=>{
        const comment = comments.find((c)=>c.id === commentId);
        setComments((prev)=>prev.filter((c)=>c.id !== commentId));
        // Update comment count on task
        if (comment?.taskId) {
            const task = tasks.find((t)=>t.id === comment.taskId);
            if (task) {
                updateTask(comment.taskId, {
                    commentCount: Math.max(0, task.commentCount - 1)
                });
            }
        }
    }, [
        comments,
        tasks,
        updateTask
    ]);
    const addReaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((commentId, emoji, userId)=>{
        setComments((prev)=>prev.map((c)=>c.id === commentId ? {
                    ...c,
                    reactions: [
                        ...c.reactions || [],
                        {
                            emoji,
                            userId,
                            createdAt: new Date()
                        }
                    ]
                } : c));
    }, []);
    const removeReaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((commentId, emoji, userId)=>{
        setComments((prev)=>prev.map((c)=>c.id === commentId ? {
                    ...c,
                    reactions: (c.reactions || []).filter((r)=>!(r.emoji === emoji && r.userId === userId))
                } : c));
    }, []);
    // ===========================
    // EXPENSE ACTIONS
    // ===========================
    const addExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((expense)=>{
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
        setExpenses((prev)=>[
                newExpense,
                ...prev
            ]);
        // Update project budget spent
        if (newExpense.projectId && newExpense.status === "approved") {
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(newExpense.projectId);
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
    }, [
        selectedProjectId,
        updateProject
    ]);
    const updateExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((expenseId, updates)=>{
        setExpenses((prev)=>prev.map((e)=>e.id === expenseId ? {
                    ...e,
                    ...updates
                } : e));
    }, []);
    const deleteExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((expenseId)=>{
        const expense = expenses.find((e)=>e.id === expenseId);
        // If expense was approved, adjust budget
        if (expense?.status === "approved" && expense.projectId) {
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(expense.projectId);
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
        setExpenses((prev)=>prev.filter((e)=>e.id !== expenseId));
    }, [
        expenses,
        updateProject
    ]);
    const approveExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((expenseId, approverId)=>{
        const expense = expenses.find((e)=>e.id === expenseId);
        if (expense) {
            updateExpense(expenseId, {
                status: "approved",
                approvedBy: approverId
            });
            // Update project budget
            const project = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProjectById"])(expense.projectId);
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
    }, [
        expenses,
        updateExpense,
        updateProject
    ]);
    const rejectExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((expenseId, approverId, reason)=>{
        updateExpense(expenseId, {
            status: "rejected",
            approvedBy: approverId
        });
        // Could add rejection reason to metadata in a real app
        if (reason) {
            // Add to activity log or notification
            console.log(`Expense ${expenseId} rejected: ${reason}`);
        }
    }, [
        updateExpense
    ]);
    const getProjectExpenses = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        return expenses.filter((e)=>e.projectId === projectId);
    }, [
        expenses
    ]);
    // ===========================
    // FILE ACTIONS
    // ===========================
    const attachFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((file)=>{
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
        setProjectDocuments((prev)=>[
                newFile,
                ...prev
            ]);
        // Update attachment count on task if taskId provided
        if (file.taskId) {
            const task = tasks.find((t)=>t.id === file.taskId);
            if (task) {
                updateTask(file.taskId, {
                    attachmentCount: task.attachmentCount + 1
                });
            }
        }
        return newFile;
    }, [
        selectedProjectId,
        tasks,
        updateTask
    ]);
    const updateFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((fileId, updates)=>{
        setProjectDocuments((prev)=>prev.map((f)=>f.id === fileId ? {
                    ...f,
                    ...updates
                } : f));
    }, []);
    const removeFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((fileId)=>{
        const file = projectDocuments.find((f)=>f.id === fileId);
        setProjectDocuments((prev)=>prev.filter((f)=>f.id !== fileId));
        // Update attachment count on task
        if (file?.taskId) {
            const task = tasks.find((t)=>t.id === file.taskId);
            if (task) {
                updateTask(file.taskId, {
                    attachmentCount: Math.max(0, task.attachmentCount - 1)
                });
            }
        }
    }, [
        projectDocuments,
        tasks,
        updateTask
    ]);
    const getProjectFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        return projectDocuments.filter((f)=>f.projectId === projectId);
    }, [
        projectDocuments
    ]);
    const getTaskFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId)=>{
        return projectDocuments.filter((f)=>f.taskId === taskId);
    }, [
        projectDocuments
    ]);
    // ===========================
    // DEPENDENCY ACTIONS
    // ===========================
    const addDependency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId, dependsOnTaskId, type = "blocks")=>{
        const task = tasks.find((t)=>t.id === taskId);
        if (!task) return;
        const newDependency = {
            taskId: dependsOnTaskId,
            type
        };
        const currentDependencies = task.dependencies || [];
        // Check if dependency already exists
        const exists = currentDependencies.some((d)=>d.taskId === dependsOnTaskId && d.type === type);
        if (!exists) {
            updateTask(taskId, {
                dependencies: [
                    ...currentDependencies,
                    newDependency
                ]
            });
        }
    }, [
        tasks,
        updateTask
    ]);
    const removeDependency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId, dependsOnTaskId)=>{
        const task = tasks.find((t)=>t.id === taskId);
        if (!task?.dependencies) return;
        updateTask(taskId, {
            dependencies: task.dependencies.filter((d)=>d.taskId !== dependsOnTaskId)
        });
    }, [
        tasks,
        updateTask
    ]);
    const getDependencies = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId)=>{
        const task = tasks.find((t)=>t.id === taskId);
        return task?.dependencies || [];
    }, [
        tasks
    ]);
    const getBlockedTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId)=>{
        return tasks.filter((t)=>t.dependencies?.some((d)=>d.taskId === taskId && d.type === "blocked-by"));
    }, [
        tasks
    ]);
    // ===========================
    // MILESTONE ACTIONS
    // ===========================
    const createMilestone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((milestone)=>{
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
        setMilestones((prev)=>[
                newMilestone,
                ...prev
            ]);
        return newMilestone;
    }, [
        selectedProjectId
    ]);
    const updateMilestone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((milestoneId, updates)=>{
        setMilestones((prev)=>prev.map((m)=>m.id === milestoneId ? {
                    ...m,
                    ...updates,
                    updatedAt: new Date()
                } : m));
    }, []);
    const deleteMilestone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((milestoneId)=>{
        setMilestones((prev)=>prev.filter((m)=>m.id !== milestoneId));
    }, []);
    // ===========================
    // FILTER & VIEW ACTIONS
    // ===========================
    const setProjectFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((filters)=>{
        setProjectFiltersState((prev)=>({
                ...prev,
                ...filters
            }));
    }, []);
    const setTaskFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((filters)=>{
        setTaskFiltersState((prev)=>({
                ...prev,
                ...filters
            }));
    }, []);
    const clearFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setProjectFiltersState({});
        setTaskFiltersState({});
    }, []);
    const setView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((view)=>{
        setSelectedView(view);
    }, []);
    const saveView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((view)=>{
        const newView = {
            id: `view-${Date.now()}`,
            name: view.name || "New View",
            type: view.type || "task",
            filters: view.filters || {},
            createdBy: "user-1",
            createdAt: new Date(),
            ...view
        };
        setSavedViews((prev)=>[
                newView,
                ...prev
            ]);
        return newView;
    }, []);
    const loadView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((viewId)=>{
        const view = savedViews.find((v)=>v.id === viewId);
        if (view) {
            if (view.type === "project") {
                setProjectFiltersState(view.filters);
            } else {
                setTaskFiltersState(view.filters);
            }
        }
    }, [
        savedViews
    ]);
    // ===========================
    // NOTIFICATION ACTIONS
    // ===========================
    const markNotificationRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((notificationId)=>{
        setNotifications((prev)=>prev.map((n)=>n.id === notificationId ? {
                    ...n,
                    read: true,
                    readAt: new Date()
                } : n));
    }, []);
    const markAllNotificationsRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setNotifications((prev)=>prev.map((n)=>({
                    ...n,
                    read: true,
                    readAt: new Date()
                })));
    }, []);
    const dismissInsight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((insightId)=>{
        setAIInsights((prev)=>prev.map((i)=>i.id === insightId ? {
                    ...i,
                    dismissed: true,
                    dismissedAt: new Date(),
                    dismissedBy: "user-1"
                } : i));
    }, []);
    // ===========================
    // GETTER FUNCTIONS
    // ===========================
    const getProjectAnalytics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockProjectAnalytics"][projectId];
    }, []);
    const getProjectTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTasksByProjectId"])(projectId);
    }, []);
    const getProjectMilestones = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getMilestonesByProjectId"])(projectId);
    }, []);
    const getProjectActivities = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActivitiesByProjectId"])(projectId);
    }, []);
    const getTaskComments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCommentsByTaskId"])(taskId);
    }, []);
    const getUnreadNotifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        return notifications.filter((n)=>!n.read);
    }, [
        notifications
    ]);
    const getProjectInsights = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((projectId)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$projects$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAIInsightsByProjectId"])(projectId).filter((i)=>!i.dismissed);
    }, []);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ProjectsContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/contexts/projects-context.tsx",
        lineNumber: 1218,
        columnNumber: 5
    }, this);
}
function useProjects() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(ProjectsContext);
    if (!context) {
        throw new Error("useProjects must be used within a ProjectsProvider");
    }
    return context;
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/hooks/use-drag-drop.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDragDrop",
    ()=>useDragDrop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
'use client';
;
;
function useDragDrop() {
    const [draggedFile, setDraggedFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dropTarget, setDropTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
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
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success('File moved', {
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
}),
"[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$sidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/sidebar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$area$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/chat-area.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$conversation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/chat-conversation.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$prompt$2d$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/prompt-input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$edit$2d$message$2d$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/edit-message-dialog.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$drive$2d$main$2d$area$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/drive-main-area.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$projects$2d$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/projects-panel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$projects$2d$context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/contexts/projects-context.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/nanoid/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/generative-ui-renderer.tsx [app-ssr] (ecmascript)");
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
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("chat");
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("dark");
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [webSearchEnabled, setWebSearchEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isRecording, setIsRecording] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialMessages"]);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("ready");
    const [streamingMessageId, setStreamingMessageId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedModel, setSelectedModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("gemini-2.0-flash-exp");
    const [branches, setBranches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentBranchId, setCurrentBranchId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [messageVersionIndices, setMessageVersionIndices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [showDebug, setShowDebug] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Edit message state
    const [editingMessage, setEditingMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setMounted(true);
        const savedTheme = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
        setTheme(initialTheme);
        document.documentElement.classList.toggle("dark", initialTheme === "dark");
    }, []);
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
    const streamMockResponse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (messageId, userContent)=>{
        setStatus("streaming");
        setStreamingMessageId(messageId);
        console.log("[mock] starting mock stream for", messageId, "prompt:", userContent);
        // Select a random mock response with UI components
        const mockResponse = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockGenerativeResponses"][Math.floor(Math.random() * __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockGenerativeResponses"].length)];
        // Simulate streaming by adding content character by character
        let currentContent = "";
        const chunkSize = 15 // Characters per chunk
        ;
        const delay = 50 // ms between chunks
        ;
        for(let i = 0; i < mockResponse.length; i += chunkSize){
            currentContent = mockResponse.substring(0, i + chunkSize);
            // Update message with streamed content
            setMessages((prev)=>prev.map((msg)=>{
                    if (msg.versions.some((v)=>v.id === messageId)) {
                        // Check if content has UI components
                        const uiComponents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasUIComponents"])(currentContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractUIComponents"])(currentContent) : undefined;
                        const textContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasUIComponents"])(currentContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractTextContent"])(currentContent) : currentContent;
                        return {
                            ...msg,
                            versions: msg.versions.map((v)=>v.id === messageId ? {
                                    ...v,
                                    content: textContent,
                                    uiComponents,
                                    hasUI: !!uiComponents && uiComponents.length > 0
                                } : v)
                        };
                    }
                    return msg;
                }));
            // Wait before next chunk
            await new Promise((resolve)=>setTimeout(resolve, delay));
        }
        setStatus("ready");
        setStreamingMessageId(null);
        console.log("[mock] finished mock stream for", messageId);
    }, []);
    // Real API streaming function
    const streamAIResponse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (messageId, userContent)=>{
        setStatus("streaming");
        setStreamingMessageId(messageId);
        try {
            // Convert chat messages to API format
            const apiMessages = messages.map((msg)=>({
                    role: msg.from === "user" ? "user" : "assistant",
                    content: msg.versions[0]?.content || ""
                }));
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
                const uiComponents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasUIComponents"])(textResponse) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractUIComponents"])(textResponse) : undefined;
                const textContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasUIComponents"])(textResponse) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractTextContent"])(textResponse) : textResponse;
                if (uiComponents && uiComponents.length > 0) {
                    console.log(`[plain-text] Found ${uiComponents.length} UI components:`, uiComponents.map((c)=>c.type));
                }
                setMessages((prev)=>prev.map((msg)=>{
                        if (msg.versions.some((v)=>v.id === messageId)) {
                            return {
                                ...msg,
                                versions: msg.versions.map((v)=>v.id === messageId ? {
                                        ...v,
                                        content: textContent,
                                        uiComponents,
                                        hasUI: !!uiComponents && uiComponents.length > 0
                                    } : v)
                            };
                        }
                        return msg;
                    }));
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
                    setMessages((prev)=>prev.map((msg)=>{
                            if (msg.versions.some((v)=>v.id === messageId)) {
                                // Check if content has UI components
                                const uiComponents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasUIComponents"])(fullContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractUIComponents"])(fullContent) : undefined;
                                const textContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasUIComponents"])(fullContent) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$generative$2d$ui$2d$renderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractTextContent"])(fullContent) : fullContent;
                                if (uiComponents && uiComponents.length > 0) {
                                    console.log(`[streaming] Found ${uiComponents.length} UI components:`, uiComponents.map((c)=>c.type));
                                }
                                return {
                                    ...msg,
                                    versions: msg.versions.map((v)=>v.id === messageId ? {
                                            ...v,
                                            content: textContent,
                                            uiComponents,
                                            hasUI: !!uiComponents && uiComponents.length > 0
                                        } : v)
                                };
                            }
                            return msg;
                        }));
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
            setMessages((prev)=>prev.map((msg)=>{
                    if (msg.versions.some((v)=>v.id === messageId)) {
                        return {
                            ...msg,
                            versions: msg.versions.map((v)=>v.id === messageId ? {
                                    ...v,
                                    content: "Sorry, I encountered an error. Please try again."
                                } : v)
                        };
                    }
                    return msg;
                }));
        }
    }, [
        messages,
        selectedModel,
        streamMockResponse
    ]);
    const addUserMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((content)=>{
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
        setMessages((prev)=>[
                ...prev,
                userMessage
            ]);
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
                sources: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockSources"],
                reasoning: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockReasoning"],
                tools: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTools"]
            }
        };
        setMessages((prev)=>[
                ...prev,
                assistantMessage
            ]);
        console.log("created assistant message", assistantMessageId);
        // Stream real AI response
        streamAIResponse(assistantMessageId, content);
    }, [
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
    const handleCopy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((content)=>{
        navigator.clipboard.writeText(content);
        // Could add a toast notification here
        console.log("Copied to clipboard");
    }, []);
    // Handle branching from a message
    const handleBranch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((messageKey, model)=>{
        // Find the index of the message where we're branching from
        const messageIndex = messages.findIndex((msg)=>msg.key === messageKey);
        if (messageIndex === -1) return;
        // Create a new branch with messages up to and including the branch point
        const branchMessages = messages.slice(0, messageIndex + 1);
        const newBranch = {
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
            name: `Branch from message ${messageIndex + 1}${model ? ` (${availableModels.find((m)=>m.id === model)?.name})` : ""}`,
            createdAt: Date.now(),
            branchedFromMessageKey: messageKey,
            messages: branchMessages
        };
        setBranches((prev)=>[
                ...prev,
                newBranch
            ]);
        // Switch to the new branch
        setCurrentBranchId(newBranch.id);
        setMessages(branchMessages);
        // If a specific model was selected, update the current model
        if (model) {
            setSelectedModel(model);
        }
        console.log(`Created branch: ${newBranch.name}`);
    // Could add a toast notification here
    }, [
        messages
    ]);
    // Handle regenerating an assistant response
    const handleRegenerate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((messageKey, model)=>{
        // Find the message to regenerate
        const messageIndex = messages.findIndex((msg)=>msg.key === messageKey);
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
        setMessages((prev)=>prev.map((msg)=>{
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
            }));
        // Update the current version index to show the new version
        setMessageVersionIndices((prev)=>({
                ...prev,
                [messageKey]: targetMessage.versions.length
            }));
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
    }, [
        messages,
        selectedModel,
        streamAIResponse
    ]);
    // Handle editing a message
    const handleEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((messageKey, versionId)=>{
        const message = messages.find((msg)=>msg.key === messageKey);
        if (!message) return;
        const version = message.versions.find((v)=>v.id === versionId);
        if (!version) return;
        setEditingMessage({
            messageKey,
            versionId,
            content: version.content,
            from: message.from
        });
    }, [
        messages
    ]);
    const handleSaveEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((newContent)=>{
        if (!editingMessage) return;
        const { messageKey } = editingMessage;
        // Create a new version with the edited content
        const newVersionId = `${editingMessage.from}-${Date.now()}-edit`;
        setMessages((prev)=>prev.map((msg)=>{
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
            }));
        // Update the current version index to show the new version
        setMessageVersionIndices((prev)=>({
                ...prev,
                [messageKey]: messages.find((m)=>m.key === messageKey)?.versions.length || 0
            }));
        setEditingMessage(null);
    }, [
        editingMessage,
        messages
    ]);
    if (!mounted) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$projects$2d$context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProjectsProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DriveProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-screen bg-background transition-colors",
                children: [
                    sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$sidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                    !sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setSidebarOpen(true),
                        className: "fixed left-4 top-4 z-50 p-2 hover:bg-accent rounded",
                        title: "Open sidebar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col",
                        children: [
                            viewMode === "chat" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    messages.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$conversation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$area$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        onSuggestionClick: handleSuggestionClick
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                        lineNumber: 550,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$prompt$2d$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                            }, void 0, true) : viewMode === "drive" ? /* Drive Content Area */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$drive$2d$main$2d$area$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DriveMainArea"], {}, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 569,
                                columnNumber: 13
                            }, this) : /* Projects Content Area */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$projects$2d$panel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProjectsPanel"], {}, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 572,
                                columnNumber: 13
                            }, this),
                            editingMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$edit$2d$message$2d$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed left-4 bottom-24 z-50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowDebug((s)=>!s),
                                className: "px-3 py-2 rounded bg-muted text-sm border border-border",
                                children: showDebug ? "Hide Debug" : "Show Debug"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 589,
                                columnNumber: 11
                            }, this),
                            showDebug && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 max-h-64 w-96 overflow-auto bg-card border border-border p-2 rounded text-xs",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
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
}),
];

//# sourceMappingURL=Desktop_STHASI-T3_STHASI_src_82281a20._.js.map