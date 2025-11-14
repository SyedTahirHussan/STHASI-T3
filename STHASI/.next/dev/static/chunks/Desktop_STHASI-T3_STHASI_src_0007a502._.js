(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/STHASI-T3/STHASI/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-drive-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockActivityLogs",
    ()=>mockActivityLogs,
    "mockAnalytics",
    ()=>mockAnalytics,
    "mockComments",
    ()=>mockComments,
    "mockFileVersions",
    ()=>mockFileVersions,
    "mockFiles",
    ()=>mockFiles,
    "mockFolders",
    ()=>mockFolders,
    "mockShareSettings",
    ()=>mockShareSettings,
    "mockStorageQuota",
    ()=>mockStorageQuota
]);
const mockFolders = [
    {
        id: 'folder-1',
        name: 'Documents',
        parentId: null,
        color: '#3b82f6',
        icon: 'FileText',
        isShared: false,
        createdAt: new Date('2024-01-15'),
        modifiedAt: new Date('2024-11-05'),
        fileCount: 8,
        size: 15728640
    },
    {
        id: 'folder-2',
        name: 'Images',
        parentId: null,
        color: '#10b981',
        icon: 'Image',
        isShared: true,
        createdAt: new Date('2024-02-10'),
        modifiedAt: new Date('2024-11-06'),
        fileCount: 12,
        size: 52428800
    },
    {
        id: 'folder-3',
        name: 'Projects',
        parentId: null,
        color: '#f59e0b',
        icon: 'FolderGit2',
        isShared: false,
        createdAt: new Date('2024-03-20'),
        modifiedAt: new Date('2024-11-07'),
        fileCount: 25,
        size: 104857600
    },
    {
        id: 'folder-4',
        name: 'Work',
        parentId: 'folder-1',
        color: '#8b5cf6',
        icon: 'Briefcase',
        isShared: true,
        createdAt: new Date('2024-04-05'),
        modifiedAt: new Date('2024-11-04'),
        fileCount: 6,
        size: 7340032
    },
    {
        id: 'folder-5',
        name: 'Personal',
        parentId: 'folder-1',
        color: '#ec4899',
        icon: 'Heart',
        isShared: false,
        createdAt: new Date('2024-05-12'),
        modifiedAt: new Date('2024-11-03'),
        fileCount: 4,
        size: 3145728
    },
    {
        id: 'folder-6',
        name: 'Code Snippets',
        parentId: 'folder-3',
        color: '#06b6d4',
        icon: 'Code',
        isShared: false,
        createdAt: new Date('2024-06-18'),
        modifiedAt: new Date('2024-11-08'),
        fileCount: 15,
        size: 524288
    }
];
const mockFiles = [
    {
        id: 'file-1',
        name: 'Project Proposal.pdf',
        type: 'pdf',
        extension: 'pdf',
        size: 2097152,
        mimeType: 'application/pdf',
        url: '/mock/project-proposal.pdf',
        thumbnailUrl: '/mock/thumbnails/pdf-thumb.png',
        folderId: 'folder-4',
        isStarred: true,
        isShared: true,
        shareSettings: {
            fileId: 'file-1',
            isPublic: false,
            shareLink: 'https://drive.example.com/share/abc123',
            sharedWith: [
                {
                    userId: 'user-2',
                    email: 'jane.smith@example.com',
                    name: 'Jane Smith',
                    permission: 'view',
                    sharedAt: new Date('2024-10-16')
                },
                {
                    userId: 'user-3',
                    email: 'bob.jones@example.com',
                    name: 'Bob Jones',
                    permission: 'view',
                    sharedAt: new Date('2024-10-17')
                }
            ],
            permissions: [
                'view'
            ],
            allowDownload: true,
            allowComments: true
        },
        tags: [
            'work',
            'important',
            'q4-2024'
        ],
        uploadedAt: new Date('2024-10-15'),
        modifiedAt: new Date('2024-10-20'),
        accessedAt: new Date('2024-11-07'),
        uploadedBy: 'john.doe@example.com',
        description: 'Q4 2024 project proposal for client presentation',
        version: 3,
        conversationId: 'conv-123',
        messageId: 'msg-456'
    },
    {
        id: 'file-2',
        name: 'Design Mockup.fig',
        type: 'other',
        extension: 'fig',
        size: 8388608,
        mimeType: 'application/octet-stream',
        url: '/mock/design-mockup.fig',
        thumbnailUrl: '/mock/thumbnails/figma-thumb.png',
        folderId: 'folder-3',
        isStarred: true,
        isShared: false,
        tags: [
            'design',
            'ui',
            'mockup'
        ],
        uploadedAt: new Date('2024-09-22'),
        modifiedAt: new Date('2024-11-01'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'jane.smith@example.com',
        description: 'Latest UI design mockup for mobile app',
        version: 7
    },
    {
        id: 'file-3',
        name: 'Vacation Photo.jpg',
        type: 'image',
        extension: 'jpg',
        size: 4194304,
        mimeType: 'image/jpeg',
        url: '/mock/vacation-photo.jpg',
        thumbnailUrl: '/mock/thumbnails/vacation-thumb.jpg',
        folderId: 'folder-2',
        isStarred: false,
        isShared: true,
        shareSettings: {
            fileId: 'file-3',
            isPublic: true,
            shareLink: 'https://drive.example.com/public/xyz789',
            sharedWith: [],
            permissions: [
                'view'
            ],
            allowDownload: true,
            allowComments: false
        },
        tags: [
            'vacation',
            'summer',
            '2024'
        ],
        uploadedAt: new Date('2024-07-10'),
        modifiedAt: new Date('2024-07-10'),
        accessedAt: new Date('2024-10-15'),
        uploadedBy: 'john.doe@example.com',
        version: 1
    },
    {
        id: 'file-4',
        name: 'Meeting Notes.docx',
        type: 'document',
        extension: 'docx',
        size: 524288,
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        url: '/mock/meeting-notes.docx',
        folderId: 'folder-4',
        isStarred: false,
        isShared: true,
        tags: [
            'meeting',
            'notes',
            'team'
        ],
        uploadedAt: new Date('2024-11-05'),
        modifiedAt: new Date('2024-11-06'),
        accessedAt: new Date('2024-11-06'),
        uploadedBy: 'alice.johnson@example.com',
        description: 'Weekly team meeting notes',
        version: 2,
        conversationId: 'conv-789'
    },
    {
        id: 'file-5',
        name: 'Budget Analysis.xlsx',
        type: 'spreadsheet',
        extension: 'xlsx',
        size: 1048576,
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        url: '/mock/budget-analysis.xlsx',
        folderId: 'folder-4',
        isStarred: true,
        isShared: false,
        tags: [
            'finance',
            'budget',
            '2024'
        ],
        uploadedAt: new Date('2024-10-01'),
        modifiedAt: new Date('2024-11-03'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'bob.wilson@example.com',
        description: '2024 annual budget analysis and projections',
        version: 5
    },
    {
        id: 'file-6',
        name: 'React Component.tsx',
        type: 'code',
        extension: 'tsx',
        size: 16384,
        mimeType: 'text/plain',
        url: '/mock/react-component.tsx',
        folderId: 'folder-6',
        isStarred: true,
        isShared: false,
        tags: [
            'react',
            'typescript',
            'component'
        ],
        uploadedAt: new Date('2024-11-08'),
        modifiedAt: new Date('2024-11-08'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'john.doe@example.com',
        description: 'Reusable React component with TypeScript',
        version: 1,
        conversationId: 'conv-999'
    },
    {
        id: 'file-7',
        name: 'Presentation.pptx',
        type: 'presentation',
        extension: 'pptx',
        size: 6291456,
        mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        url: '/mock/presentation.pptx',
        folderId: 'folder-3',
        isStarred: false,
        isShared: true,
        tags: [
            'presentation',
            'client',
            'demo'
        ],
        uploadedAt: new Date('2024-10-25'),
        modifiedAt: new Date('2024-10-30'),
        accessedAt: new Date('2024-11-01'),
        uploadedBy: 'sarah.lee@example.com',
        description: 'Client demo presentation',
        version: 4
    },
    {
        id: 'file-8',
        name: 'Tutorial Video.mp4',
        type: 'video',
        extension: 'mp4',
        size: 31457280,
        mimeType: 'video/mp4',
        url: '/mock/tutorial-video.mp4',
        thumbnailUrl: '/mock/thumbnails/video-thumb.jpg',
        folderId: 'folder-3',
        isStarred: false,
        isShared: false,
        tags: [
            'tutorial',
            'video',
            'training'
        ],
        uploadedAt: new Date('2024-09-15'),
        modifiedAt: new Date('2024-09-15'),
        accessedAt: new Date('2024-10-20'),
        uploadedBy: 'mike.brown@example.com',
        description: 'Step-by-step tutorial video',
        version: 1
    },
    {
        id: 'file-9',
        name: 'Audio Recording.mp3',
        type: 'audio',
        extension: 'mp3',
        size: 5242880,
        mimeType: 'audio/mpeg',
        url: '/mock/audio-recording.mp3',
        folderId: null,
        isStarred: false,
        isShared: false,
        tags: [
            'audio',
            'recording',
            'interview'
        ],
        uploadedAt: new Date('2024-08-20'),
        modifiedAt: new Date('2024-08-20'),
        accessedAt: new Date('2024-09-10'),
        uploadedBy: 'john.doe@example.com',
        description: 'Interview recording',
        version: 1
    },
    {
        id: 'file-10',
        name: 'Archive.zip',
        type: 'archive',
        extension: 'zip',
        size: 15728640,
        mimeType: 'application/zip',
        url: '/mock/archive.zip',
        folderId: 'folder-3',
        isStarred: false,
        isShared: false,
        tags: [
            'archive',
            'backup'
        ],
        uploadedAt: new Date('2024-06-30'),
        modifiedAt: new Date('2024-06-30'),
        accessedAt: new Date('2024-07-15'),
        uploadedBy: 'john.doe@example.com',
        description: 'Project backup archive',
        version: 1
    },
    {
        id: 'file-11',
        name: 'Screenshot 2024.png',
        type: 'image',
        extension: 'png',
        size: 2097152,
        mimeType: 'image/png',
        url: '/mock/screenshot.png',
        thumbnailUrl: '/mock/thumbnails/screenshot-thumb.png',
        folderId: 'folder-2',
        isStarred: false,
        isShared: false,
        tags: [
            'screenshot'
        ],
        uploadedAt: new Date('2024-11-07'),
        modifiedAt: new Date('2024-11-07'),
        accessedAt: new Date('2024-11-07'),
        uploadedBy: 'john.doe@example.com',
        version: 1
    },
    {
        id: 'file-12',
        name: 'API Documentation.md',
        type: 'code',
        extension: 'md',
        size: 32768,
        mimeType: 'text/markdown',
        url: '/mock/api-docs.md',
        folderId: 'folder-6',
        isStarred: true,
        isShared: true,
        tags: [
            'documentation',
            'api',
            'markdown'
        ],
        uploadedAt: new Date('2024-11-01'),
        modifiedAt: new Date('2024-11-07'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'dev.team@example.com',
        description: 'Complete API documentation',
        version: 3
    }
];
const mockStorageQuota = {
    total: 107374182400,
    used: 85899345920,
    breakdown: {
        images: 21474836480,
        videos: 32212254720,
        documents: 16106127360,
        audio: 10737418240,
        other: 5368709120
    }
};
const mockAnalytics = {
    totalFiles: 152,
    totalFolders: 18,
    storageUsage: mockStorageQuota,
    recentUploads: [
        {
            date: '2024-11-08',
            count: 12,
            size: 24117248
        },
        {
            date: '2024-11-07',
            count: 8,
            size: 16777216
        },
        {
            date: '2024-11-06',
            count: 15,
            size: 31457280
        },
        {
            date: '2024-11-05',
            count: 10,
            size: 20971520
        },
        {
            date: '2024-11-04',
            count: 6,
            size: 10485760
        },
        {
            date: '2024-11-03',
            count: 9,
            size: 18874368
        },
        {
            date: '2024-11-02',
            count: 11,
            size: 23068672
        }
    ],
    mostAccessedFiles: [
        {
            file: mockFiles[0],
            accessCount: 45
        },
        {
            file: mockFiles[1],
            accessCount: 38
        },
        {
            file: mockFiles[4],
            accessCount: 32
        },
        {
            file: mockFiles[5],
            accessCount: 28
        },
        {
            file: mockFiles[11],
            accessCount: 25
        }
    ],
    fileTypeDistribution: [
        {
            type: 'image',
            count: 45,
            size: 21474836480,
            percentage: 25
        },
        {
            type: 'video',
            count: 12,
            size: 32212254720,
            percentage: 37.5
        },
        {
            type: 'document',
            count: 35,
            size: 16106127360,
            percentage: 18.75
        },
        {
            type: 'pdf',
            count: 18,
            size: 8053063680,
            percentage: 9.375
        },
        {
            type: 'code',
            count: 25,
            size: 524288,
            percentage: 0.6
        },
        {
            type: 'spreadsheet',
            count: 8,
            size: 4194304,
            percentage: 4.8
        },
        {
            type: 'presentation',
            count: 5,
            size: 2621440,
            percentage: 3
        },
        {
            type: 'audio',
            count: 3,
            size: 10737418240,
            percentage: 12.5
        },
        {
            type: 'archive',
            count: 1,
            size: 15728640,
            percentage: 1.8
        }
    ],
    unusedFiles: [
        mockFiles[8],
        mockFiles[9]
    ],
    duplicates: [
        [
            mockFiles[2]
        ],
        [
            mockFiles[10]
        ]
    ],
    storageGrowth: [
        {
            date: '2024-05-01',
            used: 32212254720
        },
        {
            date: '2024-06-01',
            used: 42949672960
        },
        {
            date: '2024-07-01',
            used: 53687091200
        },
        {
            date: '2024-08-01',
            used: 64424509440
        },
        {
            date: '2024-09-01',
            used: 70866960384
        },
        {
            date: '2024-10-01',
            used: 77309411328
        },
        {
            date: '2024-11-01',
            used: 85899345920
        }
    ]
};
const mockShareSettings = [
    {
        fileId: 'file-1',
        isPublic: true,
        shareLink: 'https://drive.example.com/share/abc123',
        expiresAt: new Date('2024-12-31'),
        permissions: [
            'view',
            'comment'
        ],
        sharedWith: [
            {
                userId: 'user-1',
                email: 'client@example.com',
                name: 'Client User',
                permission: 'view',
                sharedAt: new Date('2024-10-20')
            },
            {
                userId: 'user-2',
                email: 'team@example.com',
                name: 'Team Member',
                permission: 'edit',
                sharedAt: new Date('2024-10-21')
            }
        ],
        allowDownload: true,
        allowComments: true
    }
];
const mockActivityLogs = [
    {
        id: 'activity-1',
        type: 'upload',
        fileId: 'file-6',
        fileName: 'React Component.tsx',
        userId: 'user-123',
        userName: 'John Doe',
        timestamp: new Date('2024-11-08T10:30:00'),
        details: 'Uploaded new file'
    },
    {
        id: 'activity-2',
        type: 'share',
        fileId: 'file-1',
        fileName: 'Project Proposal.pdf',
        userId: 'user-123',
        userName: 'John Doe',
        timestamp: new Date('2024-11-07T15:45:00'),
        details: 'Shared with client@example.com'
    },
    {
        id: 'activity-3',
        type: 'edit',
        fileId: 'file-4',
        fileName: 'Meeting Notes.docx',
        userId: 'user-456',
        userName: 'Alice Johnson',
        timestamp: new Date('2024-11-06T09:20:00'),
        details: 'Modified document'
    },
    {
        id: 'activity-4',
        type: 'download',
        fileId: 'file-5',
        fileName: 'Budget Analysis.xlsx',
        userId: 'user-789',
        userName: 'Bob Wilson',
        timestamp: new Date('2024-11-08T14:10:00'),
        details: 'Downloaded file'
    }
];
const mockComments = [
    {
        id: 'comment-1',
        fileId: 'file-1',
        userId: 'user-1',
        userName: 'Client User',
        userAvatar: '/avatars/client.jpg',
        content: 'This looks great! Can we adjust the timeline on page 3?',
        createdAt: new Date('2024-10-22T11:30:00'),
        replies: [
            {
                id: 'comment-2',
                fileId: 'file-1',
                userId: 'user-123',
                userName: 'John Doe',
                content: 'Sure, I\'ll update it today.',
                createdAt: new Date('2024-10-22T14:20:00'),
                replies: [],
                isResolved: false
            }
        ],
        isResolved: true
    }
];
const mockFileVersions = [
    {
        id: 'version-1',
        fileId: 'file-1',
        versionNumber: 1,
        size: 1572864,
        url: '/mock/project-proposal-v1.pdf',
        createdAt: new Date('2024-10-15'),
        createdBy: 'john.doe@example.com',
        comment: 'Initial draft'
    },
    {
        id: 'version-2',
        fileId: 'file-1',
        versionNumber: 2,
        size: 1835008,
        url: '/mock/project-proposal-v2.pdf',
        createdAt: new Date('2024-10-18'),
        createdBy: 'john.doe@example.com',
        comment: 'Added budget section'
    },
    {
        id: 'version-3',
        fileId: 'file-1',
        versionNumber: 3,
        size: 2097152,
        url: '/mock/project-proposal-v3.pdf',
        createdAt: new Date('2024-10-20'),
        createdBy: 'john.doe@example.com',
        comment: 'Final version with timeline adjustments'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/drive-utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateStoragePercentage",
    ()=>calculateStoragePercentage,
    "canPreviewFile",
    ()=>canPreviewFile,
    "downloadFile",
    ()=>downloadFile,
    "downloadMultipleFiles",
    ()=>downloadMultipleFiles,
    "extractUniqueTags",
    ()=>extractUniqueTags,
    "filterFiles",
    ()=>filterFiles,
    "formatDate",
    ()=>formatDate,
    "formatFileSize",
    ()=>formatFileSize,
    "formatRelativeTime",
    ()=>formatRelativeTime,
    "generateShareLink",
    ()=>generateShareLink,
    "getFileIcon",
    ()=>getFileIcon,
    "getFileType",
    ()=>getFileType,
    "getFileTypeColor",
    ()=>getFileTypeColor,
    "groupFilesByDate",
    ()=>groupFilesByDate,
    "sortFiles",
    ()=>sortFiles,
    "validateFile",
    ()=>validateFile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file-text.js [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/image.js [app-client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/video.js [app-client] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/music.js [app-client] (ecmascript) <export default as Music>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js [app-client] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$presentation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Presentation$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/presentation.js [app-client] (ecmascript) <export default as Presentation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$code$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCode$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file-code.js [app-client] (ecmascript) <export default as FileCode>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$archive$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Archive$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/archive.js [app-client] (ecmascript) <export default as Archive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file.js [app-client] (ecmascript) <export default as File>");
;
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = [
        'Bytes',
        'KB',
        'MB',
        'GB',
        'TB'
    ];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
function getFileType(extension) {
    const ext = extension.toLowerCase();
    // Images
    if ([
        'jpg',
        'jpeg',
        'png',
        'gif',
        'bmp',
        'svg',
        'webp',
        'ico'
    ].includes(ext)) {
        return 'image';
    }
    // Videos
    if ([
        'mp4',
        'avi',
        'mov',
        'wmv',
        'flv',
        'mkv',
        'webm'
    ].includes(ext)) {
        return 'video';
    }
    // Audio
    if ([
        'mp3',
        'wav',
        'ogg',
        'flac',
        'aac',
        'm4a'
    ].includes(ext)) {
        return 'audio';
    }
    // Documents
    if ([
        'doc',
        'docx',
        'txt',
        'rtf',
        'odt'
    ].includes(ext)) {
        return 'document';
    }
    // Spreadsheets
    if ([
        'xls',
        'xlsx',
        'csv',
        'ods'
    ].includes(ext)) {
        return 'spreadsheet';
    }
    // Presentations
    if ([
        'ppt',
        'pptx',
        'odp',
        'key'
    ].includes(ext)) {
        return 'presentation';
    }
    // PDFs
    if (ext === 'pdf') {
        return 'pdf';
    }
    // Code
    if ([
        'js',
        'jsx',
        'ts',
        'tsx',
        'py',
        'java',
        'c',
        'cpp',
        'cs',
        'php',
        'rb',
        'go',
        'rs',
        'swift',
        'kt',
        'dart',
        'html',
        'css',
        'scss',
        'json',
        'xml',
        'yaml',
        'yml',
        'md',
        'sql',
        'sh',
        'bash'
    ].includes(ext)) {
        return 'code';
    }
    // Archives
    if ([
        'zip',
        'rar',
        '7z',
        'tar',
        'gz',
        'bz2',
        'xz'
    ].includes(ext)) {
        return 'archive';
    }
    return 'other';
}
function getFileIcon(type) {
    switch(type){
        case 'image':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"];
        case 'video':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"];
        case 'audio':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__["Music"];
        case 'document':
        case 'pdf':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"];
        case 'spreadsheet':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"];
        case 'presentation':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$presentation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Presentation$3e$__["Presentation"];
        case 'code':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$code$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCode$3e$__["FileCode"];
        case 'archive':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$archive$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Archive$3e$__["Archive"];
        default:
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__["File"];
    }
}
function getFileTypeColor(type) {
    switch(type){
        case 'image':
            return 'text-green-500';
        case 'video':
            return 'text-purple-500';
        case 'audio':
            return 'text-pink-500';
        case 'document':
            return 'text-blue-500';
        case 'spreadsheet':
            return 'text-emerald-500';
        case 'presentation':
            return 'text-orange-500';
        case 'pdf':
            return 'text-red-500';
        case 'code':
            return 'text-cyan-500';
        case 'archive':
            return 'text-yellow-500';
        default:
            return 'text-gray-500';
    }
}
function formatRelativeTime(date) {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    if (diffSec < 60) return 'Just now';
    if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    if (diffDay < 30) return `${Math.floor(diffDay / 7)} week${Math.floor(diffDay / 7) > 1 ? 's' : ''} ago`;
    if (diffDay < 365) return `${Math.floor(diffDay / 30)} month${Math.floor(diffDay / 30) > 1 ? 's' : ''} ago`;
    return `${Math.floor(diffDay / 365)} year${Math.floor(diffDay / 365) > 1 ? 's' : ''} ago`;
}
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}
function filterFiles(files, filter) {
    if (!filter) return files;
    return files.filter((file)=>{
        // Text search
        if (filter.query) {
            const query = filter.query.toLowerCase();
            const matchesName = file.name.toLowerCase().includes(query);
            const matchesTags = file.tags.some((tag)=>tag.toLowerCase().includes(query));
            const matchesDescription = file.description?.toLowerCase().includes(query);
            if (!matchesName && !matchesTags && !matchesDescription) {
                return false;
            }
        }
        // File type filter
        if (filter.fileTypes.length > 0 && !filter.fileTypes.includes(file.type)) {
            return false;
        }
        // Date range filter
        if (filter.dateRange) {
            const fileDate = new Date(file.uploadedAt);
            if (fileDate < filter.dateRange.start || fileDate > filter.dateRange.end) {
                return false;
            }
        }
        // Size range filter
        if (filter.sizeRange) {
            if (file.size < filter.sizeRange.min || file.size > filter.sizeRange.max) {
                return false;
            }
        }
        // Tags filter
        if (filter.tags.length > 0) {
            const hasTag = filter.tags.some((tag)=>file.tags.includes(tag));
            if (!hasTag) return false;
        }
        // Folder filter
        if (filter.folderId !== undefined && file.folderId !== filter.folderId) {
            return false;
        }
        // Starred filter
        if (filter.isStarred !== undefined && file.isStarred !== filter.isStarred) {
            return false;
        }
        // Shared filter
        if (filter.isShared !== undefined && file.isShared !== filter.isShared) {
            return false;
        }
        // Uploaded by filter
        if (filter.uploadedBy && file.uploadedBy !== filter.uploadedBy) {
            return false;
        }
        return true;
    });
}
function sortFiles(files, sortBy, order) {
    const sorted = [
        ...files
    ].sort((a, b)=>{
        let comparison = 0;
        switch(sortBy){
            case 'name':
                comparison = a.name.localeCompare(b.name);
                break;
            case 'date':
                comparison = new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
                break;
            case 'size':
                comparison = a.size - b.size;
                break;
            case 'type':
                comparison = a.type.localeCompare(b.type);
                break;
            case 'modified':
                comparison = new Date(a.modifiedAt).getTime() - new Date(b.modifiedAt).getTime();
                break;
        }
        return order === 'asc' ? comparison : -comparison;
    });
    return sorted;
}
function canPreviewFile(file) {
    return [
        'image',
        'pdf',
        'code',
        'document',
        'video',
        'audio'
    ].includes(file.type);
}
function generateShareLink(fileId) {
    return `https://drive.example.com/share/${fileId}`;
}
function calculateStoragePercentage(used, total) {
    return Math.round(used / total * 100);
}
function extractUniqueTags(files) {
    const tags = new Set();
    files.forEach((file)=>{
        file.tags.forEach((tag)=>tags.add(tag));
    });
    return Array.from(tags).sort();
}
function groupFilesByDate(files) {
    const groups = {
        today: [],
        yesterday: [],
        thisWeek: [],
        thisMonth: [],
        older: []
    };
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    files.forEach((file)=>{
        const fileDate = new Date(file.uploadedAt);
        if (fileDate >= today) {
            groups.today.push(file);
        } else if (fileDate >= yesterday) {
            groups.yesterday.push(file);
        } else if (fileDate >= weekAgo) {
            groups.thisWeek.push(file);
        } else if (fileDate >= monthAgo) {
            groups.thisMonth.push(file);
        } else {
            groups.older.push(file);
        }
    });
    return groups;
}
function validateFile(file, maxSize, allowedTypes) {
    // Check size
    if (maxSize && file.size > maxSize) {
        return {
            valid: false,
            error: `File size exceeds ${formatFileSize(maxSize)}`
        };
    }
    // Check type
    if (allowedTypes && allowedTypes.length > 0) {
        const ext = file.name.split('.').pop()?.toLowerCase();
        if (!ext || !allowedTypes.includes(ext)) {
            return {
                valid: false,
                error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`
            };
        }
    }
    return {
        valid: true
    };
}
async function downloadFile(file) {
    // In a real app, this would trigger an actual download
    console.log(`Downloading file: ${file.name}`);
    // Simulate download
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
async function downloadMultipleFiles(files) {
    console.log(`Downloading ${files.length} files as zip`);
// In a real app, this would create a zip and download
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialMessages",
    ()=>initialMessages,
    "mockReasoning",
    ()=>mockReasoning,
    "mockResponses",
    ()=>mockResponses,
    "mockSources",
    ()=>mockSources,
    "mockTools",
    ()=>mockTools,
    "suggestions",
    ()=>suggestions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
;
const mockSources = [
    {
        href: "https://web.dev/articles/vitals",
        title: "Web Vitals - Essential metrics for a healthy site"
    },
    {
        href: "https://react.dev/learn",
        title: "React Documentation - Learn React"
    },
    {
        href: "https://developer.mozilla.org/en-US/docs/Web/Performance",
        title: "MDN Web Performance"
    }
];
const mockReasoning = {
    content: `First, I need to understand what aspects of web development the user is interested in.\n\nGiven the broad nature of the question, I should cover multiple important areas: performance, security, UX, and development practices.\n\nI'll structure the response with clear headings and bullet points for readability.\n\nEach section should be actionable and provide concrete examples rather than abstract concepts.`,
    duration: 2340
};
const mockTools = [
    {
        name: "web_search",
        description: "Search the web for current best practices",
        status: "completed",
        parameters: {
            query: "modern web development best practices 2025"
        },
        result: "Found 5 relevant articles from authoritative sources"
    },
    {
        name: "code_analyzer",
        description: "Analyze code patterns and suggest improvements",
        status: "completed",
        parameters: {
            language: "typescript",
            pattern: "react-hooks"
        },
        result: "Identified 3 optimization opportunities"
    }
];
const initialMessages = [
    {
        key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
        from: "user",
        versions: [
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: "What are the best practices for building modern web applications?"
            },
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: "Can you explain modern web development best practices?"
            }
        ]
    },
    {
        key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
        from: "assistant",
        versions: [
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: `When building modern web applications, here are some key best practices to follow:

## Performance
- **Code Splitting**: Load only what you need when you need it
- **Image Optimization**: Use modern formats like WebP and lazy loading
- **Caching Strategies**: Implement proper HTTP caching and service workers

## Security
- **HTTPS Everywhere**: Always use SSL/TLS
- **Input Validation**: Never trust user input
- **CORS Configuration**: Properly configure cross-origin requests

## User Experience
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Follow WCAG guidelines
- **Loading States**: Always show feedback to users

## Development
- **TypeScript**: Type safety prevents bugs
- **Testing**: Unit, integration, and E2E tests
- **Version Control**: Use Git with meaningful commits

Would you like me to dive deeper into any of these areas?`
            },
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: `Here are the essential best practices for modern web development:

### 🚀 Performance First
Optimize your bundle size, use lazy loading, and implement proper caching strategies. Every millisecond counts!

### 🔒 Security Matters
Always use HTTPS, validate inputs, and keep dependencies updated. Security should never be an afterthought.

### 💡 Developer Experience
Use TypeScript for type safety, write comprehensive tests, and maintain clean, documented code.

### 🎨 User-Centric Design
Responsive layouts, accessibility, and intuitive interfaces should be at the core of every project.

What specific area would you like to explore?`
            }
        ],
        sources: mockSources,
        reasoning: mockReasoning,
        tools: mockTools
    }
];
const mockResponses = [
    "That's a great question! Modern web development has evolved significantly. The key is to focus on user experience while maintaining code quality and performance. Let me break this down for you with some practical examples.",
    "I'd be happy to help you understand this concept better. From my experience, the most important thing is to start with a solid foundation and build incrementally. Here's what I recommend based on current best practices.",
    "This is an interesting topic that comes up frequently in web development. The approach depends on your specific use case, but there are some universal principles we can apply. Let me explain the key considerations.",
    "Great choice of topic! This is something many developers struggle with initially. The good news is that once you understand the fundamentals, it becomes much clearer. Let's explore this together.",
    "Excellent question! There are several ways to approach this, and I'll walk you through the most effective ones. The key is understanding the tradeoffs between different solutions."
];
const suggestions = [
    "What are the latest trends in AI?",
    "How does machine learning work?",
    "Explain quantum computing basics",
    "Best practices for React development",
    "Tell me about TypeScript benefits",
    "How to optimize database queries?"
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
"[project]/Desktop/STHASI-T3/STHASI/src/hooks/use-drive-shortcuts.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDriveShortcuts",
    ()=>useDriveShortcuts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function useDriveShortcuts(options = {}) {
    _s();
    const { onOpenUpload, onOpenSearch, onCloseModal, onNavigateNext, onNavigatePrevious, onShowHelp, enabled = true } = options;
    const { deleteFiles, selectedFiles, selectFile, files, clearSelection } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDrive"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDriveShortcuts.useEffect": ()=>{
            if (!enabled) return;
            const handleKeyDown = {
                "useDriveShortcuts.useEffect.handleKeyDown": (e)=>{
                    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
                    const modifierKey = isMac ? e.metaKey : e.ctrlKey;
                    // Ignore shortcuts when typing in input fields
                    const target = e.target;
                    const isInputField = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
                    // Ctrl/Cmd+U: Open upload
                    if (modifierKey && e.key.toLowerCase() === 'u' && !isInputField) {
                        e.preventDefault();
                        onOpenUpload?.();
                        return;
                    }
                    // Ctrl/Cmd+F: Focus search (allow override for search input)
                    if (modifierKey && e.key.toLowerCase() === 'f') {
                        e.preventDefault();
                        onOpenSearch?.();
                        return;
                    }
                    // Ctrl/Cmd+A: Select all files
                    if (modifierKey && e.key.toLowerCase() === 'a' && !isInputField) {
                        e.preventDefault();
                        files.forEach({
                            "useDriveShortcuts.useEffect.handleKeyDown": (file)=>selectFile(file.id)
                        }["useDriveShortcuts.useEffect.handleKeyDown"]);
                        return;
                    }
                    // Delete/Backspace: Delete selected files
                    if ((e.key === 'Delete' || e.key === 'Backspace') && !isInputField) {
                        if (selectedFiles.length > 0) {
                            e.preventDefault();
                            const confirmDelete = window.confirm(`Delete ${selectedFiles.length} file${selectedFiles.length > 1 ? 's' : ''}?`);
                            if (confirmDelete) {
                                deleteFiles(selectedFiles);
                            }
                        }
                        return;
                    }
                    // Escape: Close modal or clear selection
                    if (e.key === 'Escape') {
                        if (onCloseModal) {
                            onCloseModal();
                        } else if (selectedFiles.length > 0) {
                            clearSelection();
                        }
                        return;
                    }
                    // Arrow Right: Navigate to next (in preview)
                    if (e.key === 'ArrowRight' && onNavigateNext) {
                        e.preventDefault();
                        onNavigateNext();
                        return;
                    }
                    // Arrow Left: Navigate to previous (in preview)
                    if (e.key === 'ArrowLeft' && onNavigatePrevious) {
                        e.preventDefault();
                        onNavigatePrevious();
                        return;
                    }
                    // ?: Show keyboard shortcuts help
                    if ((e.key === '?' || e.key === '/') && e.shiftKey && !isInputField) {
                        e.preventDefault();
                        onShowHelp?.();
                        return;
                    }
                }
            }["useDriveShortcuts.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "useDriveShortcuts.useEffect": ()=>{
                    window.removeEventListener('keydown', handleKeyDown);
                }
            })["useDriveShortcuts.useEffect"];
        }
    }["useDriveShortcuts.useEffect"], [
        enabled,
        onOpenUpload,
        onOpenSearch,
        onCloseModal,
        onNavigateNext,
        onNavigatePrevious,
        onShowHelp,
        deleteFiles,
        selectedFiles,
        selectFile,
        files,
        clearSelection
    ]);
}
_s(useDriveShortcuts, "LkuczqbgqVnt6sxLa9+uN+3oOYA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDrive"]
    ];
});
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
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$drive$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/drive-panel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/contexts/drive-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$icons$2f$dist$2f$react$2d$icons$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/@radix-ui/react-icons/dist/react-icons.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-data.ts [app-client] (ecmascript)");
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
// Available AI models for branching and regeneration
const availableModels = [
    {
        id: "gemini-2.5-flash",
        name: "Gemini 2.5 Flash"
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
    const [selectedModel, setSelectedModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("gemini-2.5-flash");
    const [branches, setBranches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentBranchId, setCurrentBranchId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [messageVersionIndices, setMessageVersionIndices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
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
    const streamResponse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[streamResponse]": async (messageId, content)=>{
            setStatus("streaming");
            setStreamingMessageId(messageId);
            // Split into chunks (words and punctuation) for more natural streaming
            const tokens = content.match(/[\w']+|[.,!?;:]|\s+/g) || [];
            let currentContent = "";
            for(let i = 0; i < tokens.length; i++){
                const token = tokens[i];
                currentContent += token;
                setMessages({
                    "Home.useCallback[streamResponse]": (prev)=>prev.map({
                            "Home.useCallback[streamResponse]": (msg)=>{
                                if (msg.versions.some({
                                    "Home.useCallback[streamResponse]": (v)=>v.id === messageId
                                }["Home.useCallback[streamResponse]"])) {
                                    return {
                                        ...msg,
                                        versions: msg.versions.map({
                                            "Home.useCallback[streamResponse]": (v)=>v.id === messageId ? {
                                                    ...v,
                                                    content: currentContent
                                                } : v
                                        }["Home.useCallback[streamResponse]"])
                                    };
                                }
                                return msg;
                            }
                        }["Home.useCallback[streamResponse]"])
                }["Home.useCallback[streamResponse]"]);
                // Variable delays for more natural feel
                let delay = 30 // Base delay
                ;
                // Longer pause after punctuation
                if (/[.,!?;:]/.test(token)) {
                    delay = 200;
                } else if (token.includes('\n')) {
                    delay = 300;
                } else if (/\s+/.test(token)) {
                    delay = 10;
                } else {
                    delay = Math.random() * 60 + 30;
                }
                await new Promise({
                    "Home.useCallback[streamResponse]": (resolve)=>setTimeout(resolve, delay)
                }["Home.useCallback[streamResponse]"]);
            }
            setStatus("ready");
            setStreamingMessageId(null);
        }
    }["Home.useCallback[streamResponse]"], []);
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
            // Show "thinking" indicator
            setStatus("streaming");
            // Simulate processing time before response
            setTimeout({
                "Home.useCallback[addUserMessage]": ()=>{
                    const assistantMessageId = `assistant-${Date.now()}`;
                    const randomResponse = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockResponses"][Math.floor(Math.random() * __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockResponses"].length)];
                    // Randomly include enhanced features for demonstration
                    const includeExtras = Math.random() > 0.3;
                    const assistantMessage = {
                        key: `assistant-${Date.now()}`,
                        from: "assistant",
                        versions: [
                            {
                                id: assistantMessageId,
                                content: ""
                            }
                        ],
                        // Add sources, reasoning, and tools randomly for demo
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
                    streamResponse(assistantMessageId, randomResponse);
                }
            }["Home.useCallback[addUserMessage]"], 500);
        }
    }["Home.useCallback[addUserMessage]"], [
        streamResponse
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
            const randomResponse = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockResponses"][Math.floor(Math.random() * __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockResponses"].length)];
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
            // Stream the new response
            streamResponse(newVersionId, randomResponse);
        }
    }["Home.useCallback[handleRegenerate]"], [
        messages,
        selectedModel,
        streamResponse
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$contexts$2f$drive$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DriveProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-screen bg-background transition-colors",
            children: [
                sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    onToggleSidebar: ()=>setSidebarOpen(false),
                    onOpenDrive: ()=>setViewMode("drive"),
                    viewMode: viewMode
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                    lineNumber: 336,
                    columnNumber: 11
                }, this),
                !sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setSidebarOpen(true),
                    className: "fixed left-4 top-4 z-50 p-2 hover:bg-accent rounded",
                    title: "Open sidebar",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                        className: "w-5 h-5 text-muted-foreground"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                        lineNumber: 349,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                    lineNumber: 344,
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
                                    lineNumber: 359,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$chat$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    onSuggestionClick: handleSuggestionClick
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                    lineNumber: 369,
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
                                    lineNumber: 373,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true) : /* Drive Content Area */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 flex flex-col overflow-hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 flex items-center justify-center text-muted-foreground",
                                children: "Drive content area"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 390,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                            lineNumber: 388,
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
                            lineNumber: 398,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: toggleTheme,
                            className: "fixed top-4 right-4 z-50 p-2 hover:bg-accent rounded transition-colors",
                            title: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
                            children: theme === "dark" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$icons$2f$dist$2f$react$2d$icons$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SunIcon"], {
                                className: "w-5 h-5 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 413,
                                columnNumber: 33
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$icons$2f$dist$2f$react$2d$icons$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MoonIcon"], {
                                className: "w-5 h-5 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                                lineNumber: 413,
                                columnNumber: 89
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                            lineNumber: 408,
                            columnNumber: 11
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
                            lineNumber: 417,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                    lineNumber: 353,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$drive$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrivePanel"], {
                    isOpen: driveOpen,
                    onClose: ()=>setDriveOpen(false)
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
                    lineNumber: 432,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
            lineNumber: 334,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/app/page.tsx",
        lineNumber: 333,
        columnNumber: 5
    }, this);
}
_s(Home, "ikuZu99RE/CxcTS61LrYwVUTIMU=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_STHASI-T3_STHASI_src_0007a502._.js.map