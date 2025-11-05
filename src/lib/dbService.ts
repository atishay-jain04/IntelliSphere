import { databases, appwriteConfig, ID, Query } from './appwrite';
import { LearningPath, UserProgress } from '@/types';

export const dbService = {
  async createLearningPath(userId: string, path: LearningPath): Promise<LearningPath> {
    try {
      const response = await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.learningPathsCollectionId,
        ID.unique(),
        {
          userId,
          pathId: path.id,
          topic: path.topic,
          description: path.description,
          modules: JSON.stringify(path.modules),
          progress: path.progress,
          createdAt: path.createdAt
        }
      );
      return this.mapDocumentToLearningPath(response);
    } catch (error) {
      console.error('Error creating learning path:', error);
      throw error;
    }
  },

  async getLearningPaths(userId: string): Promise<LearningPath[]> {
    try {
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

  mapDocumentToLearningPath(doc: Record<string, unknown>): LearningPath {
    return {
      id: doc.pathId as string,
      topic: doc.topic as string,
      description: doc.description as string,
      modules: JSON.parse(doc.modules as string),
      progress: doc.progress as number,
      createdAt: doc.createdAt as string,
      documentId: doc.$id as string
    } as LearningPath & { documentId: string };
  }
};
