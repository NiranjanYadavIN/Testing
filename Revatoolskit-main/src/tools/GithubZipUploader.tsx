"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import JSZip from "jszip";
import {
  Github,
  UploadCloud,
  FileArchive,
  CheckCircle2,
  AlertCircle,
  Key,
  GitBranch,
  Folder,
  FileText,
  ExternalLink,
  Eye,
  EyeOff,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  HelpCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Layers,
  FileCode,
  HardDrive,
  Info,
  SlidersHorizontal,
  ShieldAlert
} from "lucide-react";
import { useI18n } from "../i18n/context";
import { getGithubZipUploaderTranslations } from "../i18n/github-zip-uploader-translations";

const MAX_ZIP_BYTES = 25 * 1024 * 1024;
const MAX_ARCHIVE_BYTES = 50 * 1024 * 1024;
const MAX_ENTRY_BYTES = 10 * 1024 * 1024;
const MAX_ARCHIVE_FILES = 1000;

interface ExtractedFile {
  path: string;
  size: number;
  isBinary: boolean;
  content: string; // utf-8 text or base64 string
}

interface GitHubUser {
  login: string;
  name?: string;
  avatar_url?: string;
}

export default function GithubZipUploader() {
  const { lang } = useI18n();
  const tr = useMemo(() => getGithubZipUploaderTranslations(lang), [lang]);

  // Authentication State
  const [token, setToken] = useState<string>("");
  const [showToken, setShowToken] = useState<boolean>(false);
  const [rememberToken, setRememberToken] = useState<boolean>(false);
  const [tokenStorageReady, setTokenStorageReady] = useState<boolean>(false);
  const [verifyingToken, setVerifyingToken] = useState<boolean>(false);
  const [authUser, setAuthUser] = useState<GitHubUser | null>(null);
  const [tokenError, setTokenError] = useState<string | null>(null);

  // Repo & Branch State
  const [repoInput, setRepoInput] = useState<string>("");
  const [branch, setBranch] = useState<string>("main");
  const [branches, setBranches] = useState<string[]>([]);
  const [isFetchingBranches, setIsFetchingBranches] = useState<boolean>(false);
  const [customBranch, setCustomBranch] = useState<string>("");
  const [subPath, setSubPath] = useState<string>("");
  const [showSubPathInput, setShowSubPathInput] = useState<boolean>(false);
  const [commitMessage, setCommitMessage] = useState<string>("");

  // ZIP & Extraction State
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractedFiles, setExtractedFiles] = useState<ExtractedFile[]>([]);
  const [totalUncompressedSize, setTotalUncompressedSize] = useState<number>(0);
  const [stripRoot, setStripRoot] = useState<boolean>(true);
  const [ignoreJunk, setIgnoreJunk] = useState<boolean>(true);
  const [showFileList, setShowFileList] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Advanced Sync Options State (Mirror Sync is ON by default when ZIP is selected)
  const [mirrorSync, setMirrorSync] = useState<boolean>(false);
  const [protectMetadata, setProtectMetadata] = useState<boolean>(true);
  const [advancedSyncOpen, setAdvancedSyncOpen] = useState<boolean>(true);

  // Upload Progress & Result State
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<{
    step: string;
    percent: number;
    current?: number;
    total?: number;
  }>({ step: "", percent: 0 });
  const [uploadResult, setUploadResult] = useState<{
    commitSha: string;
    commitUrl: string;
    repoUrl: string;
    branch: string;
    filesCount: number;
  } | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);

  // Restore a token only when the user previously opted in to persistent storage.
  useEffect(() => {
    try {
      const optedIn = localStorage.getItem("revatools_github_pat_remember") === "true";
      const savedToken = optedIn ? localStorage.getItem("revatools_github_pat") : null;
      if (savedToken) {
        setRememberToken(true);
        setToken(savedToken);
        verifyToken(savedToken);
      } else {
        localStorage.removeItem("revatools_github_pat");
        localStorage.removeItem("revatools_github_pat_remember");
      }
    } catch {
      // Ignore localStorage access errors.
    } finally {
      setTokenStorageReady(true);
    }
  }, []);

  // Persist the token only while the explicit remember option is enabled.
  useEffect(() => {
    if (!tokenStorageReady) return;
    try {
      if (rememberToken && token.trim()) {
        localStorage.setItem("revatools_github_pat", token.trim());
        localStorage.setItem("revatools_github_pat_remember", "true");
      } else {
        localStorage.removeItem("revatools_github_pat");
        localStorage.removeItem("revatools_github_pat_remember");
      }
    } catch {
      // Storage may be unavailable in private browsing modes.
    }
  }, [rememberToken, token, tokenStorageReady]);

  const handleTokenChange = (val: string) => {
    setToken(val);
    setAuthUser(null);
    setTokenError(null);
  };

  const handleClearToken = () => {
    setToken("");
    setRememberToken(false);
    setAuthUser(null);
    setTokenError(null);
    try {
      localStorage.removeItem("revatools_github_pat");
      localStorage.removeItem("revatools_github_pat_remember");
    } catch {}
  };

  // Verify GitHub Token via API
  const verifyToken = async (tokenToVerify?: string) => {
    const t = (tokenToVerify || token).trim();
    if (!t) {
      setTokenError(tr.errorTokenRequired);
      return;
    }
    setVerifyingToken(true);
    setTokenError(null);
    try {
      const res = await fetch("https://api.github.com/user", {
        headers: {
          Authorization: `Bearer ${t}`,
          Accept: "application/vnd.github.v3+json",
        },
      });

      if (!res.ok) {
        if (res.status === 401) {
          throw new Error(tr.errorUnauthorized);
        } else if (res.status === 403) {
          throw new Error(tr.errorRateLimit);
        } else {
          throw new Error(`${tr.tokenInvalid} (HTTP ${res.status})`);
        }
      }

      const data = await res.json();
      setAuthUser({
        login: data.login,
        name: data.name || data.login,
        avatar_url: data.avatar_url,
      });
    } catch (err: any) {
      setAuthUser(null);
      setTokenError(err.message || tr.tokenInvalid);
    } finally {
      setVerifyingToken(false);
    }
  };

  // Parse repo input (handles username/repo or https://github.com/username/repo)
  const parseRepo = useCallback((): { owner: string; repo: string } | null => {
    const clean = repoInput.trim();
    if (!clean) return null;

    // Check full URL
    const urlMatch = clean.match(/github\.com\/([^\/]+)\/([^\/\.]+)/i);
    if (urlMatch) {
      return { owner: urlMatch[1], repo: urlMatch[2].replace(/\.git$/, "") };
    }

    // Check owner/repo format
    const slashParts = clean.split("/").map((p) => p.trim());
    if (slashParts.length === 2 && slashParts[0] && slashParts[1]) {
      return { owner: slashParts[0], repo: slashParts[1].replace(/\.git$/, "") };
    }

    return null;
  }, [repoInput]);

  // Fetch branches list
  const handleFetchBranches = async () => {
    const parsed = parseRepo();
    if (!parsed) {
      setGeneralError(tr.errorRepoInvalid);
      return;
    }
    if (!token.trim()) {
      setGeneralError(tr.errorTokenRequired);
      return;
    }

    setIsFetchingBranches(true);
    setGeneralError(null);
    try {
      const res = await fetch(
        `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/branches?per_page=100`,
        {
          headers: {
            Authorization: `Bearer ${token.trim()}`,
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error(tr.errorNotFound);
        } else if (res.status === 401) {
          throw new Error(tr.errorUnauthorized);
        }
        throw new Error(tr.errorBranchFetch);
      }

      const data = await res.json();
      if (Array.isArray(data)) {
        const names = data.map((b: any) => b.name);
        setBranches(names);
        if (names.includes("main")) {
          setBranch("main");
        } else if (names.includes("master")) {
          setBranch("master");
        } else if (names.length > 0) {
          setBranch(names[0]);
        }
      }
    } catch (err: any) {
      setGeneralError(err.message || tr.errorBranchFetch);
    } finally {
      setIsFetchingBranches(false);
    }
  };

  // Helper to format bytes
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  // Check if a file is binary based on extension or buffer check
  const isBinaryFile = (filename: string, uint8: Uint8Array): boolean => {
    const ext = filename.split(".").pop()?.toLowerCase() || "";
    const binaryExtensions = [
      "png", "jpg", "jpeg", "gif", "webp", "ico", "bmp", "tiff", "svgz",
      "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx",
      "zip", "tar", "gz", "rar", "7z", "bz2", "xz",
      "mp3", "mp4", "wav", "ogg", "webm", "avi", "mov", "flac",
      "woff", "woff2", "ttf", "eot", "otf",
      "exe", "dll", "so", "dylib", "bin", "iso", "wasm"
    ];
    if (binaryExtensions.includes(ext)) return true;

    // Check first 1000 bytes for null character
    const checkLength = Math.min(uint8.length, 1000);
    for (let i = 0; i < checkLength; i++) {
      if (uint8[i] === 0) return true;
    }
    return false;
  };

  // Convert Uint8Array to base64 string
  const uint8ToBase64 = (bytes: Uint8Array): string => {
    let binary = "";
    const len = bytes.byteLength;
    const chunkSize = 8192;
    for (let i = 0; i < len; i += chunkSize) {
      const chunk = bytes.subarray(i, Math.min(i + chunkSize, len));
      binary += String.fromCharCode.apply(null, Array.from(chunk));
    }
    return btoa(binary);
  };

  // Process and extract ZIP archive in browser
  const processZipFile = async (file: File) => {
    setIsExtracting(true);
    setGeneralError(null);
    setExtractedFiles([]);
    setTotalUncompressedSize(0);

    try {
      if (file.size > MAX_ZIP_BYTES) {
        throw new Error(tr.errorZipRead + " Maximum compressed archive size is 25 MB.");
      }
      const zip = new JSZip();
      const zipData = await zip.loadAsync(file);
      const rawEntries: { path: string; entry: JSZip.JSZipObject }[] = [];

      zipData.forEach((relativePath, entry) => {
        if (!entry.dir) {
          rawEntries.push({ path: relativePath, entry });
        }
      });

      if (rawEntries.length === 0) {
        throw new Error(tr.errorNoFilesToUpload);
      }
      if (rawEntries.length > MAX_ARCHIVE_FILES) {
        throw new Error(tr.errorZipRead + " The archive can contain at most 1,000 files.");
      }
      const estimatedArchiveBytes = rawEntries.reduce((total, item) => {
        const size = (item.entry as JSZip.JSZipObject & { _data?: { uncompressedSize?: number } })._data?.uncompressedSize || 0;
        return total + size;
      }, 0);
      if (estimatedArchiveBytes > MAX_ARCHIVE_BYTES) {
        throw new Error(tr.errorZipRead + " Expanded archive size must not exceed 50 MB.");
      }

      // Check if there's a single outer root directory
      let detectedRootFolder = "";
      const pathSegments = rawEntries.map((e) => e.path.split("/"));
      if (pathSegments.length > 0 && pathSegments.every((s) => s.length > 1 && s[0] === pathSegments[0][0])) {
        detectedRootFolder = pathSegments[0][0] + "/";
      }

      const files: ExtractedFile[] = [];
      let totalSize = 0;

      for (const { path, entry } of rawEntries) {
        // Filter junk files if enabled
        if (ignoreJunk) {
          const lower = path.toLowerCase();
          if (
            lower.includes("__macosx/") ||
            lower.endsWith(".ds_store") ||
            lower.endsWith("thumbs.db") ||
            lower.includes("/.git/") ||
            lower.startsWith(".git/")
          ) {
            continue;
          }
        }

        // Strip single root folder if enabled
        let targetPath = path;
        if (stripRoot && detectedRootFolder && targetPath.startsWith(detectedRootFolder)) {
          targetPath = targetPath.slice(detectedRootFolder.length);
        }

        if (!targetPath) continue;
        targetPath = targetPath.split(String.fromCharCode(92)).join("/");
        const pathSegments = targetPath.split("/").filter((segment) => segment !== "" && segment !== ".");
        if (
          targetPath.startsWith("/") ||
          /^[a-z]:/i.test(targetPath) ||
          pathSegments.some((segment) => segment === "..")
        ) {
          throw new Error(tr.errorZipRead + " The archive contains an unsafe file path.");
        }
        targetPath = pathSegments.join("/");
        if (!targetPath) continue;
        const estimatedFileBytes = (entry as JSZip.JSZipObject & { _data?: { uncompressedSize?: number } })._data?.uncompressedSize || 0;
        if (estimatedFileBytes > MAX_ENTRY_BYTES) {
          throw new Error(tr.errorZipRead + " Each file must be 10 MB or smaller.");
        }

        // Read file bytes
        const uint8 = await entry.async("uint8array");
        if (uint8.length > MAX_ENTRY_BYTES || totalSize + uint8.length > MAX_ARCHIVE_BYTES) {
          throw new Error(tr.errorZipRead + " Expanded archive size must not exceed 50 MB, with a 10 MB per-file limit.");
        }
        totalSize += uint8.length;
        const binary = isBinaryFile(targetPath, uint8);

        if (binary) {
          files.push({
            path: targetPath,
            size: uint8.length,
            isBinary: true,
            content: uint8ToBase64(uint8),
          });
        } else {
          const text = new TextDecoder("utf-8").decode(uint8);
          files.push({
            path: targetPath,
            size: uint8.length,
            isBinary: false,
            content: text,
          });
        }
      }

      if (files.length === 0) {
        throw new Error(tr.errorNoFilesToUpload);
      }

      setExtractedFiles(files);
      setTotalUncompressedSize(totalSize);
    } catch (err: any) {
      setGeneralError(err.message || tr.errorZipRead);
      setZipFile(null);
    } finally {
      setIsExtracting(false);
    }
  };

  // File Drop & Selection Handlers
  const handleFileSelect = (file: File) => {
    if (!file.name.toLowerCase().endsWith(".zip")) {
      setGeneralError(tr.errorZipRead);
      return;
    }
    setZipFile(file);
    setMirrorSync(true); // By default mirror option on when zip selected!
    setProtectMetadata(true);
    setAdvancedSyncOpen(true);
    processZipFile(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // Re-process when stripRoot or ignoreJunk changes
  useEffect(() => {
    if (zipFile) {
      processZipFile(zipFile);
    }
  }, [stripRoot, ignoreJunk]);

  // Main Upload & Push Process (Git Data API - Atomic Single Commit)
  const handleUploadToGitHub = async () => {
    const t = token.trim();
    if (!t) {
      setGeneralError(tr.errorTokenRequired);
      return;
    }
    const parsed = parseRepo();
    if (!parsed) {
      setGeneralError(tr.errorRepoInvalid);
      return;
    }
    const targetBranch = (branch === "__custom__" ? customBranch : branch).trim();
    if (!targetBranch) {
      setGeneralError(tr.errorBranchRequired);
      return;
    }
    if (extractedFiles.length === 0) {
      setGeneralError(tr.errorZipRequired);
      return;
    }

    setIsUploading(true);
    setGeneralError(null);
    setUploadResult(null);

    const headers = {
      Authorization: `Bearer ${t}`,
      Accept: "application/vnd.github.v3+json",
      "Content-Type": "application/json",
    };

    try {
      // 1. Get current branch reference
      setUploadProgress({ step: tr.stepBranchRef, percent: 10 });
      let branchSha = "";
      let baseTreeSha = "";
      let isNewBranch = false;

      const refRes = await fetch(
        `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/ref/heads/${targetBranch}`,
        { headers }
      );

      if (refRes.ok) {
        const refData = await refRes.json();
        branchSha = refData.object.sha;
      } else if (refRes.status === 404) {
        // Branch doesn't exist yet, fetch repository default branch commit
        isNewBranch = true;
        const repoRes = await fetch(
          `https://api.github.com/repos/${parsed.owner}/${parsed.repo}`,
          { headers }
        );
        if (!repoRes.ok) {
          throw new Error(tr.errorNotFound);
        }
        const repoData = await repoRes.json();
        const defaultBranch = repoData.default_branch || "main";

        const defaultRefRes = await fetch(
          `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/ref/heads/${defaultBranch}`,
          { headers }
        );
        if (!defaultRefRes.ok) {
          throw new Error(tr.errorNotFound);
        }
        const defaultRefData = await defaultRefRes.json();
        branchSha = defaultRefData.object.sha;
      } else {
        throw new Error(tr.errorNotFound);
      }

      // 2. Get base tree SHA from latest commit
      setUploadProgress({ step: tr.stepBaseTree, percent: 20 });
      const commitRes = await fetch(
        `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/commits/${branchSha}`,
        { headers }
      );
      if (!commitRes.ok) {
        throw new Error("Failed to fetch commit object.");
      }
      const commitData = await commitRes.json();
      baseTreeSha = commitData.tree.sha;

      // 3. Upload Blobs to GitHub in concurrent batches
      setUploadProgress({
        step: tr.stepUploadingBlobs,
        percent: 25,
        current: 0,
        total: extractedFiles.length,
      });

      const treeItems: Array<{
        path: string;
        mode: string;
        type: string;
        sha: string;
      }> = [];

      const cleanSubPath = subPath.trim().replace(/^\/+|\/+$/g, "");
      const BATCH_SIZE = 4;

      for (let i = 0; i < extractedFiles.length; i += BATCH_SIZE) {
        const batch = extractedFiles.slice(i, i + BATCH_SIZE);

        await Promise.all(
          batch.map(async (file) => {
            const blobRes = await fetch(
              `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/blobs`,
              {
                method: "POST",
                headers,
                body: JSON.stringify({
                  content: file.content,
                  encoding: file.isBinary ? "base64" : "utf-8",
                }),
              }
            );

            if (!blobRes.ok) {
              const errJson = await blobRes.json().catch(() => ({}));
              throw new Error(
                `Failed to create blob for ${file.path}: ${errJson.message || blobRes.statusText}`
              );
            }

            const blobData = await blobRes.json();
            const filePath = cleanSubPath
              ? `${cleanSubPath}/${file.path}`
              : file.path;

            treeItems.push({
              path: filePath,
              mode: "100644",
              type: "blob",
              sha: blobData.sha,
            });
          })
        );

        const processed = Math.min(i + BATCH_SIZE, extractedFiles.length);
        const percent = 25 + Math.floor((processed / extractedFiles.length) * 55);
        setUploadProgress({
          step: `${tr.stepUploadingBlobs} (${processed}/${extractedFiles.length})...`,
          percent,
          current: processed,
          total: extractedFiles.length,
        });
      }

      // 4. Create new Git Tree
      setUploadProgress({ step: tr.stepCreatingTree, percent: 85 });

      if (mirrorSync) {
        try {
          const existingTreeRes = await fetch(
            `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/trees/${baseTreeSha}?recursive=1`,
            { headers }
          );
          if (existingTreeRes.ok) {
            const existingTreeData = await existingTreeRes.json();
            const uploadedPathSet = new Set(treeItems.map((item) => item.path.toLowerCase()));

            if (Array.isArray(existingTreeData.tree)) {
              for (const item of existingTreeData.tree) {
                if (item.type !== "blob") continue;
                const itemPathLower = item.path.toLowerCase();

                // If file is already being uploaded from ZIP, skip
                if (uploadedPathSet.has(itemPathLower)) continue;

                // 1. If cleanSubPath is configured and file is OUTSIDE subPath, preserve it
                if (cleanSubPath && !item.path.startsWith(cleanSubPath + "/")) {
                  treeItems.push({
                    path: item.path,
                    mode: item.mode,
                    type: item.type,
                    sha: item.sha,
                  });
                  uploadedPathSet.add(itemPathLower);
                  continue;
                }

                // 2. If protectMetadata is enabled and file is repository metadata, preserve it
                if (protectMetadata) {
                  const isMetadata =
                    itemPathLower === "readme.md" ||
                    itemPathLower.startsWith("readme") ||
                    itemPathLower === "license" ||
                    itemPathLower.startsWith("license") ||
                    itemPathLower === ".gitignore" ||
                    itemPathLower.startsWith(".github/");

                  if (isMetadata) {
                    treeItems.push({
                      path: item.path,
                      mode: item.mode,
                      type: item.type,
                      sha: item.sha,
                    });
                    uploadedPathSet.add(itemPathLower);
                  }
                }
              }
            }
          }
        } catch {
          // If recursive tree fetch fails, proceed with uploaded files
        }
      }

      const treePayload: Record<string, any> = { tree: treeItems };
      if (!mirrorSync) {
        treePayload.base_tree = baseTreeSha;
      }

      const treeRes = await fetch(
        `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/trees`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(treePayload),
        }
      );

      if (!treeRes.ok) {
        const errJson = await treeRes.json().catch(() => ({}));
        throw new Error(errJson.message || "Failed to create Git tree.");
      }
      const newTreeData = await treeRes.json();

      // 5. Create atomic Git Commit
      setUploadProgress({ step: tr.stepCreatingCommit, percent: 92 });
      const message =
        commitMessage.trim() ||
        `${tr.commitMsgPlaceholder} (${extractedFiles.length} files)`;

      const newCommitRes = await fetch(
        `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/commits`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            message,
            tree: newTreeData.sha,
            parents: [branchSha],
          }),
        }
      );

      if (!newCommitRes.ok) {
        const errJson = await newCommitRes.json().catch(() => ({}));
        throw new Error(errJson.message || "Failed to create Git commit.");
      }
      const newCommitData = await newCommitRes.json();

      // 6. Update Branch Reference (or create if new branch)
      setUploadProgress({ step: tr.stepUpdatingRef, percent: 98 });
      let updateRefRes: Response;

      if (isNewBranch) {
        updateRefRes = await fetch(
          `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/refs`,
          {
            method: "POST",
            headers,
            body: JSON.stringify({
              ref: `refs/heads/${targetBranch}`,
              sha: newCommitData.sha,
            }),
          }
        );
      } else {
        updateRefRes = await fetch(
          `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/refs/heads/${targetBranch}`,
          {
            method: "PATCH",
            headers,
            body: JSON.stringify({
              sha: newCommitData.sha,
              force: false,
            }),
          }
        );
      }

      if (!updateRefRes.ok) {
        if (updateRefRes.status === 409) {
          throw new Error(tr.errorConflict);
        }
        const errJson = await updateRefRes.json().catch(() => ({}));
        throw new Error(errJson.message || "Failed to update branch reference.");
      }

      // Complete!
      setUploadProgress({ step: tr.stepDone, percent: 100 });
      setUploadResult({
        commitSha: newCommitData.sha,
        commitUrl: `https://github.com/${parsed.owner}/${parsed.repo}/commit/${newCommitData.sha}`,
        repoUrl: `https://github.com/${parsed.owner}/${parsed.repo}/tree/${targetBranch}`,
        branch: targetBranch,
        filesCount: extractedFiles.length,
      });
    } catch (err: any) {
      setGeneralError(err.message || tr.errorUploadFailed);
    } finally {
      setIsUploading(false);
    }
  };

  const resetAll = () => {
    setZipFile(null);
    setExtractedFiles([]);
    setTotalUncompressedSize(0);
    setUploadResult(null);
    setGeneralError(null);
    setUploadProgress({ step: "", percent: 0 });
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 text-slate-800 dark:text-slate-100">
      {/* Privacy & Security Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-white flex items-center justify-center shadow shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white block">
                {tr.toolTitle}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {tr.toolSubtitle}
              </span>
            </div>
          </div>

          {/* Privacy Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {tr.badgeClientSide}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              <HardDrive className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              {tr.badgeNoServer}
            </span>
          </div>
        </div>
      </div>

      {/* Success View */}
      {uploadResult && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 sm:p-8 shadow-sm text-center">
          <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-emerald-900 dark:text-emerald-100">
            {tr.successHeading}
          </h2>
          <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-1 max-w-lg mx-auto">
            {tr.successMessage}
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-4 bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/80 rounded-xl p-4 shadow-sm text-left">
            <div>
              <span className="text-xs text-slate-500 block">{tr.branchNameLabel}</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <GitBranch className="w-4 h-4 text-emerald-600" />
                {uploadResult.branch}
              </span>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />
            <div>
              <span className="text-xs text-slate-500 block">{tr.filesCommittedLabel}</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {uploadResult.filesCount}
              </span>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />
            <div>
              <span className="text-xs text-slate-500 block">{tr.commitShaLabel}</span>
              <span className="text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                {uploadResult.commitSha.substring(0, 7)}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={uploadResult.commitUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              {tr.viewCommitBtn}
            </a>
            <a
              href={uploadResult.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-sm border border-slate-200 dark:border-slate-700 shadow-sm transition-all"
            >
              <Github className="w-4 h-4" />
              {tr.viewRepoBtn}
            </a>
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-sm transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              {tr.uploadAnotherBtn}
            </button>
          </div>
        </div>
      )}

      {/* Main Form (when not uploaded) */}
      {!uploadResult && (
        <div className="space-y-6">
          {/* Section 1: Authentication */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                <Key className="w-5 h-5 text-amber-500" />
                {tr.tokenHeading}
              </h2>
              {token && (
                <button
                  type="button"
                  onClick={handleClearToken}
                  className="text-xs text-red-500 hover:text-red-600 dark:text-red-400 font-medium flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {tr.clearTokenBtn}
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div className="relative">
                <input
                  type={showToken ? "text" : "password"}
                  value={token}
                  onChange={(e) => handleTokenChange(e.target.value)}
                  placeholder={tr.tokenPlaceholder}
                  className="w-full pl-4 pr-24 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setShowToken(!showToken)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => verifyToken()}
                    disabled={verifyingToken || !token.trim()}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-lg text-xs font-semibold disabled:opacity-50 transition-all flex items-center gap-1"
                  >
                    {verifyingToken ? (
                      <RefreshCw className="w-3 h-3 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    )}
                    {verifyingToken ? tr.verifyingToken : tr.verifyTokenBtn}
                  </button>
                </div>
              </div>

              {/* Status / Auth Badge */}
              {authUser && (
                <div className="flex items-center gap-2 p-2.5 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-xl text-xs text-emerald-800 dark:text-emerald-300">
                  {authUser.avatar_url && (
                    <img
                      src={authUser.avatar_url}
                      alt={authUser.login}
                      className="w-6 h-6 rounded-full border border-emerald-300"
                    />
                  )}
                  <span className="font-semibold">{tr.tokenValid}</span>
                  <span className="font-mono bg-emerald-100 dark:bg-emerald-900/60 px-1.5 py-0.5 rounded font-bold">
                    @{authUser.login}
                  </span>
                </div>
              )}

              {tokenError && (
                <div className="p-2.5 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{tokenError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2 pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberToken}
                    onChange={(e) => setRememberToken(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                  />
                  <span>{tr.rememberTokenLabel}</span>
                </label>
                <a
                  href="https://github.com/settings/tokens/new?scopes=repo&description=RevaTools+ZIP+Uploader"
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {tr.tokenHelpLink}
                </a>
              </div>
            </div>
          </div>

          {/* Section 2: Repository & Branch */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-base sm:text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <Folder className="w-5 h-5 text-indigo-500" />
              {tr.repoHeading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Repository Input */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {tr.repoLabel} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={repoInput}
                    onChange={(e) => setRepoInput(e.target.value)}
                    placeholder={tr.repoPlaceholder}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <p className="text-xs text-slate-400">{tr.repoHelpText}</p>
              </div>

              {/* Branch Selection */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {tr.branchLabel} <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleFetchBranches}
                    disabled={isFetchingBranches || !repoInput.trim()}
                    className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-semibold flex items-center gap-1 disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3 h-3 ${isFetchingBranches ? "animate-spin" : ""}`} />
                    {isFetchingBranches ? tr.fetchingBranches : tr.fetchBranchesBtn}
                  </button>
                </div>

                {branches.length > 0 ? (
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    {branches.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                    <option value="__custom__">{tr.customBranchOption}</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder={tr.branchPlaceholder}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                )}

                {branch === "__custom__" && (
                  <input
                    type="text"
                    value={customBranch}
                    onChange={(e) => setCustomBranch(e.target.value)}
                    placeholder={tr.customBranchPlaceholder}
                    className="w-full mt-2 px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-amber-300 dark:border-amber-700 rounded-xl text-sm font-mono"
                  />
                )}
              </div>

              {/* Destination Path in Repo (Default: Root directory indicator, expandable on demand) */}
              <div className="md:col-span-2">
                {!showSubPathInput && !subPath ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 px-4 bg-slate-50/70 dark:bg-slate-950/40 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <Folder className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>
                        {tr.destinationTargetLabel}:{" "}
                        <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                          {tr.rootDirectoryBadge}
                        </span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowSubPathInput(true)}
                      className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:underline inline-flex items-center gap-1 self-start sm:self-auto cursor-pointer"
                    >
                      + {tr.uploadToSubfolderBtn}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5 p-3.5 bg-slate-50/70 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <Folder className="w-3.5 h-3.5 text-amber-500" />
                        {tr.pathLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setSubPath("");
                          setShowSubPathInput(false);
                        }}
                        className="text-xs text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                      >
                        {tr.resetToRootBtn}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={subPath}
                      onChange={(e) => setSubPath(e.target.value)}
                      placeholder={tr.pathPlaceholder}
                      className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                      autoFocus
                    />
                    <p className="text-xs text-slate-400">{tr.pathHelpText}</p>
                  </div>
                )}
              </div>

              {/* Commit Message */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {tr.commitMsgLabel}
                </label>
                <input
                  type="text"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  placeholder={tr.commitMsgPlaceholder}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Section 3: ZIP Archive Drop & Processing */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-base sm:text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <FileArchive className="w-5 h-5 text-emerald-500" />
              {tr.zipHeading}
            </h2>

            {/* Hidden Input */}
            <input
              type="file"
              ref={fileInputRef}
              accept=".zip,application/zip,application/x-zip-compressed"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  handleFileSelect(e.target.files[0]);
                }
              }}
              className="hidden"
            />

            {!zipFile ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
                  isDragging
                    ? "border-amber-500 bg-amber-500/5 scale-101"
                    : "border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50/50 dark:bg-slate-950/50"
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-3 shadow-inner">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                  {tr.dropZipTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                  {tr.dropZipSubtitle}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="mt-4 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs rounded-xl shadow hover:bg-slate-800 transition-all"
                >
                  {tr.selectZipBtn}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* File summary bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                      <FileArchive className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-xs sm:max-w-md">
                        {zipFile.name}
                      </h4>
                      <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                        <span>{formatBytes(zipFile.size)} (ZIP)</span>
                        <span>•</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {extractedFiles.length} {tr.filesFound} ({formatBytes(totalUncompressedSize)})
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowFileList(!showFileList)}
                      className="px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg transition-all flex items-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      {showFileList ? tr.hideFilesBtn : tr.previewFilesBtn}
                      {showFileList ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      {tr.changeZipBtn}
                    </button>
                  </div>
                </div>

                {/* Extraction Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50/70 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={stripRoot}
                      onChange={(e) => setStripRoot(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                    />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block">
                        {tr.stripRootLabel}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {tr.stripRootHelp}
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={ignoreJunk}
                      onChange={(e) => setIgnoreJunk(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                    />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block">
                        {tr.ignoreJunkLabel}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {tr.ignoreJunkHelp}
                      </span>
                    </div>
                  </label>
                </div>

                {/* Collapsible Extracted Files List */}
                {showFileList && (
                  <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden max-h-60 overflow-y-auto bg-slate-50 dark:bg-slate-950 text-xs">
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {extractedFiles.map((file, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-2 flex items-center justify-between font-mono hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                        >
                          <div className="flex items-center gap-2 truncate pr-2">
                            {file.isBinary ? (
                              <FileCode className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                            ) : (
                              <FileText className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            )}
                            <span className="truncate text-slate-700 dark:text-slate-300">
                              {file.path}
                            </span>
                          </div>
                          <span className="text-slate-400 shrink-0 font-sans">
                            {formatBytes(file.size)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ADVANCED SYNC OPTIONS (Appears when ZIP is selected) */}
          {zipFile && extractedFiles.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden transition-all">
              {/* Collapsible Header */}
              <button
                type="button"
                onClick={() => setAdvancedSyncOpen(!advancedSyncOpen)}
                className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                    <SlidersHorizontal className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold tracking-wider text-slate-800 dark:text-slate-200 uppercase">
                        {tr.advancedSyncOptionsTitle}
                      </span>
                      {mirrorSync && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                          {tr.mirrorActiveBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {mirrorSync ? tr.mirrorEnabledSubtitle : tr.mirrorDisabledSubtitle}
                    </p>
                  </div>
                </div>

                <div className="text-slate-400 dark:text-slate-500 shrink-0 ml-3">
                  {advancedSyncOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Collapsible Body */}
              {advancedSyncOpen && (
                <div className="p-4 sm:p-6 pt-0 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                  <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 space-y-4">
                    {/* Toggle Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block">
                          {tr.exactMirrorSyncTitle}
                        </span>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                          {tr.exactMirrorSyncDesc}
                        </p>
                      </div>

                      {/* Animated Switch */}
                      <button
                        type="button"
                        role="switch"
                        aria-checked={mirrorSync}
                        onClick={() => setMirrorSync(!mirrorSync)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${
                          mirrorSync ? "bg-amber-500" : "bg-slate-300 dark:bg-slate-700"
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                            mirrorSync ? "translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-slate-200/80 dark:border-slate-800" />

                    {/* Protect repository metadata files checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={protectMetadata}
                        onChange={(e) => setProtectMetadata(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                      />
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          <span>{tr.protectMetadataTitle}</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                          {tr.protectMetadataDesc}
                        </p>
                      </div>
                    </label>

                    {/* Notice alert */}
                    <div className="p-3.5 rounded-xl border border-amber-300 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/30 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
                      <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed font-medium">
                        {tr.mirrorPreviewNotice}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* General Error Banner */}
          {generalError && (
            <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-2xl text-xs sm:text-sm text-red-600 dark:text-red-400 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="font-bold block">{tr.errorHeading}</span>
                <span>{generalError}</span>
              </div>
            </div>
          )}

          {/* Upload Progress Bar */}
          {isUploading && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-500" />
                  {uploadProgress.step}
                </span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                  {uploadProgress.percent}%
                </span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress.percent}%` }}
                />
              </div>
            </div>
          )}

          {/* Submit Action Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleUploadToGitHub}
              disabled={isUploading || isExtracting || !zipFile || extractedFiles.length === 0}
              className="w-full py-4 px-6 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-black text-base rounded-2xl shadow-lg hover:shadow-xl hover:scale-100.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isUploading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  {tr.uploadingBtn}
                </>
              ) : (
                <>
                  <Github className="w-5 h-5" />
                  {tr.uploadBtn}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
