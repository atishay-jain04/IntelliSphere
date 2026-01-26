'use client';

import { useState } from 'react';
import { File } from 'lucide-react';
import { storage, appwriteConfig, ID } from '@/lib/appwrite';
import { fileProcessor } from '@/lib/fileProcessor';
import { aiService } from '@/lib/aiService';
import { LearningPath } from '@/types';

interface FileUploadProps {
  onUploadComplete?: (fileId: string, fileName: string) => void;
  onLearningPathGenerated?: (path: LearningPath) => void;
}

export default function FileUpload({ onUploadComplete, onLearningPathGenerated }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ id: string; name: string }>>([]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file
    const validation = fileProcessor.validateFile(file);
    if (!validation.valid) {
      setError(validation.error || 'Invalid file');
      return;
    }

    setUploading(true);
    setProcessing(true);
    setError('');

    try {
      // Step 1: Read file content
      let content: string;
      try {
        content = await fileProcessor.readFileAsText(file);
        content = fileProcessor.cleanTextContent(content);
      } catch {
        throw new Error('Unable to read file content. Please ensure it\'s a text-based file.');
      }

      // Step 2: Upload to Appwrite
      const response = await storage.createFile(
        appwriteConfig.bucketId,
        ID.unique(),
        file
      );

      const newFile = { id: response.$id, name: file.name };
      setUploadedFiles([...uploadedFiles, newFile]);
      
      if (onUploadComplete) {
        onUploadComplete(response.$id, file.name);
      }

      // Step 3: Generate learning path from content using AI
      setUploading(false);
      
      if (!content || content.trim().length < 50) {
        throw new Error('File content is too short. Please provide a file with more content.');
      }
      
      const learningPath = await aiService.generateLearningPathFromContent(content, file.name);
      
      if (onLearningPathGenerated) {
        onLearningPathGenerated(learningPath);
      }

      e.target.value = '';
    } catch (err) {
      console.error('File upload error:', err);
      const errorMessage = err instanceof Error 
        ? err.message 
        : 'Failed to process file. Please ensure the file is readable and try again.';
      setError(errorMessage);
    } finally {
      setUploading(false);
      setProcessing(false);
    }
  };

  const handleDeleteFile = async (fileId: string) => {
    try {
      await storage.deleteFile(appwriteConfig.bucketId, fileId);
      setUploadedFiles(uploadedFiles.filter(f => f.id !== fileId));
    } catch {
      setError('Failed to delete file');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-8">
      <div className="text-center">
        <File className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Upload Study Materials
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Upload PDF or text files to generate personalized learning paths
        </p>

        <label className="cursor-pointer">
          <input
            type="file"
            onChange={handleFileUpload}
            accept=".pdf,.txt"
            className="hidden"
            disabled={uploading}
          />
          <span className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50">
            {processing ? 'Processing with AI...' : uploading ? 'Uploading...' : 'Choose File'}
          </span>
        </label>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          Supported formats: PDF, TXT (Max 10MB)
        </p>

        {error && (
          <div className="mt-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {uploadedFiles.length > 0 && (
          <div className="mt-6 space-y-2">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 text-left">Uploaded Files:</h4>
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 px-4 py-2 rounded-lg"
              >
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate flex-1">{file.name}</span>
                <button
                  onClick={() => handleDeleteFile(file.id)}
                  className="ml-2 text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
