# Drive Features Quick Reference Guide

## 🎯 Button Features Overview

### Upload or Drop Button
```
┌─────────────────────────────┐
│  ⬆️  Upload or drop         │  ◄─── Click to see menu
└─────────────────────────────┘
              │
              ▼
    ┌──────────────────────────────────┐
    │ 📁 Upload files                  │
    │ 📂 Upload folder                 │
    │ ──────────────────────────       │
    │ 📧 Send file request             │
    │ ──────────────────────────       │
    │ ☁️  Import from Google Drive     │
    └──────────────────────────────────┘
```

### Create Button
```
┌─────────────────────────────┐
│  ➕  Create                 │  ◄─── Click to see menu
└─────────────────────────────┘
              │
              ▼
    ┌──────────────────────────────────┐
    │ 📁 Folder                        │
    │ ──────────────────────────       │
    │ 📄 Document                      │
    │ 📊 Presentation                  │
    │ 📈 Spreadsheet                   │
    │ ──────────────────────────       │
    │ 🔗 Web shortcut                  │
    └──────────────────────────────────┘
```

### File Actions Menu (Right-click or ⋮)
```
┌──────────────────────────────────────┐
│ MODIFY (context-aware)               │
│ ──────────────────────────────       │
│ ✏️  Edit                              │
│    └─ Open in web editor             │
│    └─ Open in desktop app            │
│ ✍️  Sign (PDF/Doc only)               │
│    └─ Draw signature                 │
│    └─ Type signature                 │
│    └─ Upload signature               │
│ 📝 Annotate (PDF/Image/Doc)          │
│    └─ Highlight                      │
│    └─ Add text                       │
│    └─ Draw                           │
│    └─ Comment                        │
│    └─ Shapes (rectangle, circle)     │
│    └─ Arrow                          │
│ ──────────────────────────────       │
│ ⬇️  Download                          │
│ ⭐ Star / Unstar                     │
│ ──────────────────────────────       │
│ 🔗 Share                             │
│ 📋 Copy link                         │
│ ──────────────────────────────       │
│ 📝 Rename                            │
│ 📂 Move to                           │
│ ──────────────────────────────       │
│ 🗑️  Delete                            │
└──────────────────────────────────────┘
```

---

## 📋 Workflows

### Workflow 1: Upload Files from Google Drive
1. Click **"Upload or drop"**
2. Select **"Import from Google Drive"**
3. Click **"Connect to Google"** (OAuth)
4. Select files from Google Drive
5. Click **"Import files"**
6. Files appear in current folder

### Workflow 2: Request Files from Others
1. Click **"Upload or drop"**
2. Select **"Send file request"**
3. Enter request title: "Team Photos"
4. (Optional) Add emails: "john@example.com, jane@example.com"
5. (Optional) Add message
6. Click **"Create request"**
7. Copy generated link
8. Share link with recipients
9. Recipients upload files to your account

### Workflow 3: Create and Edit Document
1. Click **"Create"**
2. Select **"Document"**
3. Enter name: "Project Proposal"
4. Click **"Create"**
5. Right-click document → **"Edit"**
6. Choose **"Open in web editor"**
7. Edit with real-time collaboration

### Workflow 4: Sign a PDF
1. Find PDF file
2. Right-click → **"Sign"**
3. Choose signature method:
   - **Draw**: Use mouse to draw signature
   - **Type**: Type name in handwritten font
   - **Upload**: Upload signature image
4. Click **"Add signature"**
5. Signature added to PDF

### Workflow 5: Annotate an Image
1. Find image or PDF
2. Right-click → **"Annotate"**
3. Select tool:
   - **Highlight**: Mark important areas
   - **Text**: Add text boxes
   - **Draw**: Freehand markup
   - **Comment**: Add comment bubbles
   - **Shapes**: Add rectangles/circles
   - **Arrow**: Point to areas
4. Click **"Open annotation editor"**
5. Make annotations
6. Export annotated version

### Workflow 6: Transfer Files to Another User
1. Click **"Transfer a copy"**
2. Enter recipient email
3. Choose transfer type:
   - **Copy files**: You keep ownership
   - **Transfer ownership**: Full transfer
4. Click **"Transfer"**
5. Recipient gets email notification
6. Files appear in recipient's account

---

## 🎨 Visual States

### Button States
```
NORMAL (Secondary)
┌──────────────────┐
│  🏠  Home        │  bg-muted/30
└──────────────────┘

HOVER (Secondary)
┌──────────────────┐
│  🏠  Home        │  bg-muted/50
└──────────────────┘

NORMAL (Primary)
╔══════════════════╗
║  ⬆️  Upload      ║  border-2
╚══════════════════╝

DISABLED
┌──────────────────┐
│  🔗 Share        │  opacity-50
└──────────────────┘  (when no selection)
```

---

## 📱 Context-Aware Features

### Edit Button Visibility
| File Type | Edit Option |
|-----------|------------|
| 📄 Document | ✅ Available |
| 📊 Spreadsheet | ✅ Available |
| 📈 Presentation | ✅ Available |
| 💻 Code | ✅ Available |
| 🖼️ Image | ❌ Hidden |
| 📁 Folder | ❌ Hidden |

### Sign Button Visibility
| File Type | Sign Option |
|-----------|------------|
| 📕 PDF | ✅ Available |
| 📄 Document | ✅ Available |
| 🖼️ Image | ❌ Hidden |
| 📊 Spreadsheet | ❌ Hidden |

### Annotate Button Visibility
| File Type | Annotate Option |
|-----------|----------------|
| 📕 PDF | ✅ Available |
| 🖼️ Image | ✅ Available |
| 📄 Document | ✅ Available |
| 💻 Code | ❌ Hidden |
| 🎵 Audio | ❌ Hidden |

---

## 🔑 Keyboard Shortcuts

```
Upload Files          U
Create Folder         Shift + F
Share                 S (when file selected)
Search                Cmd/Ctrl + F
Help                  ?
```

---

## 📊 Component Dependencies

```
quick-actions.tsx
├── create-menu.tsx
│   ├── create-folder-dialog.tsx
│   ├── create-document-dialog.tsx
│   └── web-shortcut-dialog.tsx
├── upload-menu.tsx
│   ├── file-upload.tsx
│   ├── folder-upload.tsx
│   ├── file-request-dialog.tsx
│   └── google-drive-import-dialog.tsx
├── get-app-dialog.tsx
└── transfer-copy-dialog.tsx

file-actions.tsx
├── modify-menu.tsx (integrated)
├── edit-file-dialog.tsx
├── sign-file-dialog.tsx
└── annotate-file-dialog.tsx
```

---

## 🎯 Feature Matrix

| Feature | Desktop | Mobile | Offline | Collaboration |
|---------|---------|--------|---------|--------------|
| Upload files | ✅ | ✅ | ❌ | N/A |
| Upload folder | ✅ | ⚠️* | ❌ | N/A |
| Create docs | ✅ | ✅ | ❌ | ✅ |
| Edit docs | ✅ | ✅ | ⚠️** | ✅ |
| Sign docs | ✅ | ✅ | ✅ | ❌ |
| Annotate | ✅ | ✅ | ✅ | ✅ |
| File requests | ✅ | ✅ | ❌ | ✅ |
| Google Drive | ✅ | ✅ | ❌ | N/A |
| Transfer copy | ✅ | ✅ | ❌ | N/A |

\* Limited browser support for folder upload on mobile  
\*\* Offline editing with sync when online

---

## 🛠️ Implementation Checklist

- [✅] Upload menu with 4 options
- [✅] Create menu with 5 options  
- [✅] File request system with link sharing
- [✅] Google Drive OAuth integration UI
- [✅] Folder upload with structure preservation
- [✅] Document creation (3 types)
- [✅] Web shortcut creation
- [✅] Edit file dialog (2 options)
- [✅] Sign file dialog (3 methods)
- [✅] Annotate file dialog (7 tools)
- [✅] Get app dialog (2 stores)
- [✅] Transfer copy dialog (2 modes)
- [✅] Context-aware file actions
- [✅] Type-based feature visibility
- [✅] Form validation
- [✅] Loading states
- [✅] Success confirmations
- [✅] Error handling

---

## 💡 Tips & Best Practices

### For Users
1. **Use keyboard shortcuts** for faster navigation
2. **Drag & drop** works for files and folders
3. **Request files** instead of asking via email
4. **Annotate PDFs** directly without downloading
5. **Star important files** for quick access

### For Developers
1. All dialogs use controlled state
2. File type checks prevent showing invalid options
3. Forms validate before submission
4. Async operations show loading states
5. Success actions close dialogs automatically
6. Error states show user-friendly messages

---

## 🚀 Performance Notes

- Dialogs mount only when opened (lazy loading)
- File type checks cached per file
- Upload queue processed in batches
- Folder upload uses Web API efficiently
- Signature drawing canvas optimized
- Annotation tools use efficient rendering

---

## 📞 Support & Documentation

For implementation details, see:
- `DRIVE_FEATURES_IMPLEMENTATION.md` - Technical details
- Component source code - Inline documentation
- Type definitions in `types/drive.ts`

---

**Last Updated**: November 2025  
**Version**: 1.0.0  
**Components**: 13 dialogs, 3 menus, enhanced file actions
