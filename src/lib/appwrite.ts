import { Client, Account, Databases, Storage } from 'appwrite';

const client = new Client();

// Validate and get environment variables
const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1';
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || '';

if (!projectId && typeof window !== 'undefined') {
  console.warn('NEXT_PUBLIC_APPWRITE_PROJECT_ID is not set. Appwrite features may not work correctly.');
}

client.setEndpoint(endpoint).setProject(projectId);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export const appwriteConfig = {
  endpoint,
  projectId,
  databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '',
  learningPathsCollectionId: process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_LEARNING_PATHS_ID || '',
  userProgressCollectionId: process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_USER_PROGRESS_ID || '',
  bucketId: process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID || '',
};

// Validate critical configuration in development
if (process.env.NODE_ENV === 'development') {
  const requiredFields = ['databaseId', 'learningPathsCollectionId', 'userProgressCollectionId'] as const;
  const missingFields = requiredFields.filter(
    field => !appwriteConfig[field]
  );
  
  if (missingFields.length > 0 && typeof window !== 'undefined') {
    console.warn(
      `Missing Appwrite configuration: ${missingFields.join(', ')}. ` +
      'Some features may not work correctly.'
    );
  }
}

export { ID, Query } from 'appwrite';
export default client;
