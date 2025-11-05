import { Client, Account, Databases, Storage } from 'appwrite';

const client = new Client();

client
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || '');

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export const appwriteConfig = {
  endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1',
  projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || '',
  databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '',
  learningPathsCollectionId: process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_LEARNING_PATHS_ID || '',
  userProgressCollectionId: process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_USER_PROGRESS_ID || '',
  bucketId: process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID || '',
};

export { ID, Query } from 'appwrite';
export default client;
