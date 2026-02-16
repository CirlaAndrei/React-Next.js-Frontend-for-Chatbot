// src/components/documents/DocumentPanel.tsx
'use client';

import { useState, useEffect } from 'react';
import { Upload, FileText, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Document {
  id: string;
  documentId?: string;  // Some APIs return documentId instead of id
  fileName: string;
  uploadDate: string;
  chunkCount: number;
  preview: string;
}

export function DocumentPanel() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const fetchDocuments = async () => {
    try {
      const response = await fetch('http://localhost:5162/api/Debug/all-documents');
      const data = await response.json();
      setDocuments(data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };

  const uploadDocument = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    setIsUploading(true);
    try {
      await fetch('http://localhost:5162/api/Document/upload', {
        method: 'POST',
        body: formData,
      });
      await fetchDocuments(); // Refresh the list
    } catch (error) {
      console.error('Error uploading:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const deleteDocument = async (id: string) => {
    try {
      await fetch(`http://localhost:5162/api/Document/${id}`, {
        method: 'DELETE',
      });
      await fetchDocuments(); // Refresh the list
    } catch (error) {
      console.error('Error deleting:', error);
    }
  };

  // Load documents when component mounts
  useEffect(() => {
    fetchDocuments();
  }, []);

  if (isCollapsed) {
    return (
      <button
        onClick={() => setIsCollapsed(false)}
        className="h-screen bg-white border-r p-2 hover:bg-gray-50"
      >
        <ChevronRight className="w-6 h-6 text-gray-600" />
      </button>
    );
  }

  return (
    <div className="w-80 h-screen bg-white border-r flex flex-col">
      {/* Header */}
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="font-semibold text-gray-800">Documents</h2>
        <button
          onClick={() => setIsCollapsed(true)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Upload Area */}
      <div className="p-4 border-b">
        <label className="block">
          <input
            type="file"
            accept=".pdf,.txt"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadDocument(file);
            }}
            className="hidden"
          />
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50">
            <Upload className="w-6 h-6 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-600">Click to upload</p>
            <p className="text-xs text-gray-500 mt-1">PDF or TXT</p>
          </div>
        </label>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-y-auto p-4">
        {documents.length === 0 ? (
          <p className="text-sm text-gray-500 text-center mt-4">
            No documents uploaded yet
          </p>
        ) : (
          <div className="space-y-3">
            {documents.map((doc) => {
              // Use documentId if id doesn't exist, and ensure we have a string
              const docId = doc.id || doc.documentId;
              // Skip if no valid ID
              if (!docId) return null;
              
              return (
                <div key={docId} className="border rounded-lg p-3 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="flex items-start space-x-2">
                      <FileText className="w-4 h-4 text-gray-500 mt-1" />
                      <div>
                        <p className="text-sm font-medium text-gray-800 line-clamp-1">
                          {doc.fileName || 'Unnamed document'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {doc.chunkCount || 0} chunks
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteDocument(docId)}
                      className="p-1 hover:bg-red-100 rounded"
                    >
                      <X className="w-4 h-4 text-gray-500 hover:text-red-500" />
                    </button>
                  </div>
                  {doc.preview && (
                    <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                      {doc.preview}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}