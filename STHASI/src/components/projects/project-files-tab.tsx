"use client"

import React, { useState } from "react"
import {
  File,
  Folder,
  Upload,
  FileText,
  Image as ImageIcon,
  Video,
  Music,
  FileCode,
  Archive,
  Download,
  ExternalLink,
  Trash2,
  Link as LinkIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { DriveFile } from "@/types/drive"

interface ProjectFilesTabProps {
  projectId: string
  files?: DriveFile[]
  onUpload?: (file: File) => void
  onDownload?: (fileId: string) => void
  onDelete?: (fileId: string) => void
  onLinkToDrive?: () => void
}

export function ProjectFilesTab({
  projectId,
  files = [],
  onUpload,
  onDownload,
  onDelete,
  onLinkToDrive,
}: ProjectFilesTabProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [dragActive, setDragActive] = useState(false)

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i]
  }

  const getFileIcon = (type: string) => {
    const iconMap: Record<string, any> = {
      pdf: FileText,
      doc: FileText,
      docx: FileText,
      txt: FileText,
      jpg: ImageIcon,
      jpeg: ImageIcon,
      png: ImageIcon,
      gif: ImageIcon,
      svg: ImageIcon,
      mp4: Video,
      mov: Video,
      avi: Video,
      mp3: Music,
      wav: Music,
      js: FileCode,
      ts: FileCode,
      tsx: FileCode,
      jsx: FileCode,
      css: FileCode,
      html: FileCode,
      zip: Archive,
      rar: Archive,
      "7z": Archive,
    }
    const IconComponent = iconMap[type] || File
    return <IconComponent className="w-4 h-4" />
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload?.(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload?.(e.target.files[0])
    }
  }

  const totalSize = files.reduce((sum, file) => sum + file.size, 0)
  const fileTypeCount = files.reduce((acc, file) => {
    acc[file.type] = (acc[file.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Files</p>
              <p className="text-2xl font-bold">{files.length}</p>
            </div>
            <File className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>

        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Size</p>
              <p className="text-2xl font-bold">{formatFileSize(totalSize)}</p>
            </div>
            <Archive className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>

        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Documents</p>
              <p className="text-2xl font-bold">
                {(fileTypeCount.pdf || 0) + (fileTypeCount.doc || 0) + (fileTypeCount.docx || 0)}
              </p>
            </div>
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>

        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Images</p>
              <p className="text-2xl font-bold">
                {(fileTypeCount.jpg || 0) + (fileTypeCount.png || 0) + (fileTypeCount.jpeg || 0)}
              </p>
            </div>
            <ImageIcon className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold mb-2">Upload Files</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Drag and drop files here or click to browse
        </p>
        <div className="flex gap-2 justify-center">
          <Button asChild>
            <label className="cursor-pointer">
              <input
                type="file"
                className="hidden"
                onChange={handleFileInput}
                multiple
              />
              Choose Files
            </label>
          </Button>
          <Button variant="outline" onClick={onLinkToDrive}>
            <LinkIcon className="w-4 h-4 mr-2" />
            Link from Drive
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <Input
          placeholder="Search files..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <span className="text-sm text-muted-foreground">
          {filteredFiles.length} of {files.length} files
        </span>
      </div>

      {/* Files Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Modified</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredFiles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  {files.length === 0
                    ? "No files uploaded yet"
                    : "No files match your search"}
                </TableCell>
              </TableRow>
            ) : (
              filteredFiles.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getFileIcon(file.type)}
                      <span className="font-medium">{file.name}</span>
                      {file.shareSettings?.isPublic && (
                        <Badge variant="outline" className="text-xs">
                          Public
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="uppercase text-xs">
                    {file.type}
                  </TableCell>
                  <TableCell className="text-sm">
                    {formatFileSize(file.size)}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {file.modifiedAt.toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm">You</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          •••
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onDownload?.(file.id)}>
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Open in Drive
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onDelete?.(file.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
