"use client";
import {
  Folder,
  Users,
  Trash2,
  Upload,
  Search,
  LogOut,
  XCircle,
} from "lucide-react";
import { useState, useEffect } from "react";

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  url: string;
  isImage: boolean;
}

export default function ProfilePage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSection, setSelectedSection] = useState<
    "drive" | "shared" | "trash"
  >("drive");

  useEffect(() => {
    if (selectedSection === "drive") {
      refreshFiles();
    }
  }, [selectedSection]);

  const refreshFiles = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/files", {
        credentials: "include",
      });

      if (!res.ok) {
        console.error("Failed to fetch files: " + res.status);
        return;
      }

      const data = await res.json();
      setUploadedFiles(data.files || []);
    } catch (err) {
      console.error("Error fetching files:", err);
    }
  };

  const uploadToServer = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:8080/api/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      if (!res.ok) {
        const errMsg = await res.text();
        throw new Error(`Upload failed: ${errMsg}`);
      }

      return true;
    } catch (err) {
      console.error("Upload error:", err);
      return null;
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);

      for (const file of files) {
        const success = await uploadToServer(file);
        if (!success) {
          alert(`Failed to upload: ${file.name}`);
        }
      }

      await refreshFiles();
    }
  };

  const handleDeleteFile = async (fileId: string, fileName: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${fileName}"?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(
        `http://localhost:8080/api/files/${encodeURIComponent(fileId)}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!res.ok) {
        const errMsg = await res.text();
        throw new Error(`Delete failed: ${errMsg}`);
      }

      alert(`"${fileName}" deleted successfully.`);
      await refreshFiles();
    } catch (err) {
      console.error("Delete error:", err);
      alert(`Failed to delete "${fileName}".`);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8080/api/logout", {
        method: "POST",
        credentials: "include",
      });
      window.location.href = "/";
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const filteredFiles = uploadedFiles.filter(
    (file) =>
      file.name && file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function getFileExtensionLabel(fileName: string) {
    const extMatch = fileName.match(/\.(\w+)$/);
    if (!extMatch) return "Unknown file type";

    const ext = extMatch[1].toUpperCase();

    const labels: Record<string, string> = {
      PDF: "PDF File",
      DOC: "Word Document",
      DOCX: "Word Document",
      XLS: "Excel Spreadsheet",
      XLSX: "Excel Spreadsheet",
      PPT: "PowerPoint Presentation",
      PPTX: "PowerPoint Presentation",
      TXT: "Text File",
      CSV: "CSV File",
      ZIP: "ZIP Archive",
    };

    return labels[ext] || `${ext} File`;
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white border-r p-6 hidden md:flex flex-col space-y-4">
        <h2 className="text-xl font-bold text-purple-600 mb-6">My Drive</h2>
        <nav className="flex flex-col gap-4 text-gray-700">
          <button
            onClick={() => setSelectedSection("drive")}
            className={`flex items-center gap-3 hover:text-purple-600 ${
              selectedSection === "drive" ? "text-purple-600 font-semibold" : ""
            }`}
          >
            <Folder size={20} />
            My Drive
          </button>
          <button
            onClick={() => setSelectedSection("shared")}
            className={`flex items-center gap-3 hover:text-purple-600 ${
              selectedSection === "shared"
                ? "text-purple-600 font-semibold"
                : ""
            }`}
          >
            <Users size={20} />
            Shared with me
          </button>
          <button
            onClick={() => setSelectedSection("trash")}
            className={`flex items-center gap-3 hover:text-purple-600 ${
              selectedSection === "trash" ? "text-purple-600 font-semibold" : ""
            }`}
          >
            <Trash2 size={20} />
            Trash
          </button>
        </nav>
        <label
          htmlFor="file-upload"
          className="mt-auto cursor-pointer bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 hover:from-purple-600 hover:to-pink-600 transition"
        >
          <Upload size={18} />
          Upload File
        </label>
        <input
          id="file-upload"
          type="file"
          className="hidden"
          multiple
          onChange={handleFileChange}
        />
      </aside>

      <main className="flex-1 p-6">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Welcome back!</h1>
          <div className="flex items-center gap-4">
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="absolute top-2.5 left-3 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search files..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                disabled={selectedSection !== "drive"}
              />
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </header>

        {selectedSection === "shared" ? (
          <p className="text-gray-500 text-center text-lg mt-20">
            📤 Sharing will come soon
          </p>
        ) : selectedSection === "drive" ? (
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredFiles.length > 0 ? (
              filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition relative"
                >
                  <button
                    onClick={() => handleDeleteFile(file.id, file.name)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                    title="Delete File"
                  >
                    <XCircle size={20} />
                  </button>

                  <div className="font-semibold text-purple-600 truncate pr-6">
                    {file.name}
                  </div>
                  <div className="text-gray-500 text-sm mb-2">
                    {(file.size / 1024).toFixed(2)} KB
                  </div>

                  <div className="text-gray-700 text-center py-16 border rounded-md text-sm">
                    {file.isImage
                      ? "Image File"
                      : getFileExtensionLabel(file.name)}
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-full text-gray-500 text-center">
                No files uploaded yet.
              </p>
            )}
          </section>
        ) : (
          <p className="text-gray-500 text-center text-lg mt-20">
            🗑 Trash feature coming soon
          </p>
        )}
      </main>
    </div>
  );
}
