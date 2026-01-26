import { storage, appwriteConfig } from './appwrite';

export const fileProcessor = {
  /**
   * Extract text content from uploaded file
   * For now, we'll handle basic text extraction
   * In production, you'd want to use PDF parsing libraries or server-side processing
   */
  async extractTextFromFile(fileId: string): Promise<string> {
    try {
      if (!fileId || !appwriteConfig.bucketId) {
        throw new Error('Missing file ID or bucket configuration');
      }

      // Get file download URL (returns a URL object)
      const fileUrl = storage.getFileDownload(appwriteConfig.bucketId, fileId);
      
      // Fetch file content - fileUrl is already a URL string
      const response = await fetch(fileUrl);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch file: ${response.statusText}`);
      }
      
      const blob = await response.blob();
      
      // Convert to text
      const text = await blob.text();
      
      if (!text || text.trim().length === 0) {
        throw new Error('File appears to be empty or unreadable');
      }
      
      return text;
    } catch (error) {
      console.error('Error extracting text from file:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to extract text from file');
    }
  },

  /**
   * Read file as text (for client-side processing before upload)
   */
  async readFileAsText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const text = e.target?.result as string;
        resolve(text);
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      // For text files, read as text directly
      if (file.type === 'text/plain' || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
        reader.readAsText(file);
      } else {
        // For other files, try to read as text anyway
        // In production, you'd want proper PDF/DOCX parsers
        reader.readAsText(file);
      }
    });
  },

  /**
   * Validate file before processing
   */
  validateFile(file: File): { valid: boolean; error?: string } {
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    if (!file) {
      return { valid: false, error: 'No file provided' };
    }
    
    if (file.size === 0) {
      return { valid: false, error: 'File is empty' };
    }
    
    if (file.size > maxSize) {
      return { valid: false, error: 'File size must be less than 10MB' };
    }
    
    // Validate file type
    const allowedTypes = ['text/plain', 'application/pdf', 'text/markdown'];
    const allowedExtensions = ['.txt', '.pdf', '.md'];
    const fileName = file.name.toLowerCase();
    
    const hasValidExtension = allowedExtensions.some(ext => fileName.endsWith(ext));
    const hasValidType = allowedTypes.includes(file.type) || !file.type;
    
    if (!hasValidExtension && !hasValidType) {
      return { valid: false, error: 'File type not supported. Please upload a PDF or text file.' };
    }
    
    return { valid: true };
  },

  /**
   * Clean and prepare text content for AI processing
   */
  cleanTextContent(text: string): string {
    // Remove excessive whitespace
    let cleaned = text.replace(/\s+/g, ' ').trim();
    
    // Remove special characters that might interfere with processing
    cleaned = cleaned.replace(/[\x00-\x1F\x7F-\x9F]/g, '');
    
    // Limit length to avoid token limits (approximately 4000 words)
    const words = cleaned.split(' ');
    if (words.length > 4000) {
      cleaned = words.slice(0, 4000).join(' ') + '...';
    }
    
    return cleaned;
  }
};
