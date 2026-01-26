import { databases, appwriteConfig, ID, Query } from './appwrite';
import { LearningPath, UserProgress } from '@/types';

export const dbService = {
  async createLearningPath(userId: string, path: LearningPath): Promise<LearningPath> {
    try {
      if (!userId || !appwriteConfig.databaseId || !appwriteConfig.learningPathsCollectionId) {
        throw new Error('Missing required configuration for creating learning path');
      }

      if (!path || !path.id || !path.topic) {
        throw new Error('Invalid learning path data');
      }

      const response = await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.learningPathsCollectionId,
        ID.unique(),
        {
          userId,
          pathId: path.id,
          topic: String(path.topic).slice(0, 200),
          description: String(path.description || '').slice(0, 1000),
          modules: JSON.stringify(path.modules || []),
          progress: typeof path.progress === 'number' ? Math.max(0, Math.min(100, path.progress)) : 0,
          createdAt: path.createdAt || new Date().toISOString()
        }
      );
      return this.mapDocumentToLearningPath(response);
    } catch (error) {
      console.error('Error creating learning path:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to create learning path');
    }
  },

  async getLearningPaths(userId: string): Promise<LearningPath[]> {
    try {
      if (!userId || !appwriteConfig.databaseId || !appwriteConfig.learningPathsCollectionId) {
        console.warn('Missing required configuration for getting learning paths');
        return [];
      }

      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.learningPathsCollectionId,
        [Query.equal('userId', userId)]
      );
      return response.documents.map(doc => this.mapDocumentToLearningPath(doc));
    } catch (error) {
      console.error('Error getting learning paths:', error);
      return [];
    }
  },

  async getLearningPath(userId: string, pathId: string): Promise<LearningPath | null> {
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.learningPathsCollectionId,
        [
          Query.equal('userId', userId),
          Query.equal('pathId', pathId)
        ]
      );
      if (response.documents.length > 0) {
        return this.mapDocumentToLearningPath(response.documents[0]);
      }
      return null;
    } catch (error) {
      console.error('Error getting learning path:', error);
      return null;
    }
  },

  async updateLearningPath(documentId: string, path: LearningPath): Promise<LearningPath> {
    try {
      const response = await databases.updateDocument(
        appwriteConfig.databaseId,
        appwriteConfig.learningPathsCollectionId,
        documentId,
        {
          modules: JSON.stringify(path.modules),
          progress: path.progress
        }
      );
      return this.mapDocumentToLearningPath(response);
    } catch (error) {
      console.error('Error updating learning path:', error);
      throw error;
    }
  },

  async deleteLearningPath(documentId: string): Promise<void> {
    try {
      await databases.deleteDocument(
        appwriteConfig.databaseId,
        appwriteConfig.learningPathsCollectionId,
        documentId
      );
    } catch (error) {
      console.error('Error deleting learning path:', error);
      throw error;
    }
  },

  async saveUserProgress(userId: string, pathId: string, progress: UserProgress): Promise<void> {
    try {
      const existing = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.userProgressCollectionId,
        [
          Query.equal('userId', userId),
          Query.equal('pathId', pathId)
        ]
      );

      const data = {
        userId,
        pathId,
        completedModules: JSON.stringify(progress.completedModules),
        lastAccessed: progress.lastAccessed,
        overallProgress: progress.overallProgress
      };

      if (existing.documents.length > 0) {
        await databases.updateDocument(
          appwriteConfig.databaseId,
          appwriteConfig.userProgressCollectionId,
          existing.documents[0].$id,
          data
        );
      } else {
        await databases.createDocument(
          appwriteConfig.databaseId,
          appwriteConfig.userProgressCollectionId,
          ID.unique(),
          data
        );
      }
    } catch (error) {
      console.error('Error saving user progress:', error);
      throw error;
    }
  },

  mapDocumentToLearningPath(doc: Record<string, unknown>): LearningPath & { documentId: string } {
    try {
      const modules = typeof doc.modules === 'string' 
        ? JSON.parse(doc.modules) 
        : doc.modules;
      
      return {
        id: String(doc.pathId || doc.id || ''),
        topic: String(doc.topic || ''),
        description: String(doc.description || ''),
        modules: Array.isArray(modules) ? modules : [],
        progress: typeof doc.progress === 'number' ? doc.progress : 0,
        createdAt: String(doc.createdAt || new Date().toISOString()),
        documentId: String(doc.$id || '')
      };
    } catch (error) {
      console.error('Error mapping document to learning path:', error);
      throw new Error('Failed to parse learning path data');
    }
  }
};
