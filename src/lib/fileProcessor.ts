import { storage, appwriteConfig } from './appwrite';

export const fileProcessor = {
  /**
   * Extract text content from uploaded file
   * For now, we'll handle basic text extraction
   * In production, you'd want to use PDF parsing libraries or server-side processing
   */
  async extractTextFromFile(fileId: string): Promise<string> {
    try {
      // Get file download URL (returns a URL object)
      const fileUrl = storage.getFileDownload(appwriteConfig.bucketId, fileId);
      
      // Fetch file content - fileUrl is already a URL string
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      
      // Convert to text
      const text = await blob.text();
      return text;
    } catch (error) {
      console.error('Error extracting text from file:', error);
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
    
    if (file.size > maxSize) {
      return { valid: false, error: 'File size must be less than 10MB' };
    }
    
    // For now, we'll be lenient with file types since we're doing basic text extraction
    // In production, you'd want stricter validation
    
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
