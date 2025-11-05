import { account } from './appwrite';
import { ID } from 'appwrite';
import { User } from '@/types/auth';

export const authService = {
  async createAccount(email: string, password: string, name: string): Promise<User> {
    try {
      const response = await account.create(ID.unique(), email, password, name);
      await this.login(email, password);
      return response as User;
    } catch (error) {
      console.error('Error creating account:', error);
      throw error;
    }
  },

  async login(email: string, password: string): Promise<User> {
    try {
      await account.createEmailPasswordSession(email, password);
      const user = await account.get();
      return user as User;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  },

  async logout(): Promise<void> {
    try {
      await account.deleteSession('current');
    } catch (error) {
      console.error('Error logging out:', error);
      throw error;
    }
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const user = await account.get();
      return user as User;
    } catch (error) {
      return null;
    }
  },

  async updateName(name: string): Promise<User> {
    try {
      const user = await account.updateName(name);
      return user as User;
    } catch (error) {
      console.error('Error updating name:', error);
      throw error;
    }
  },

  async updatePassword(oldPassword: string, newPassword: string): Promise<void> {
    try {
      await account.updatePassword(newPassword, oldPassword);
    } catch (error) {
      console.error('Error updating password:', error);
      throw error;
    }
  }
};
