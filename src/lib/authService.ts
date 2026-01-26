import { account } from './appwrite';
import { ID } from 'appwrite';
import { User } from '@/types/auth';

export const authService = {
  async createAccount(email: string, password: string, name: string): Promise<User> {
    try {
      // Validate inputs
      if (!email || !email.includes('@')) {
        throw new Error('Invalid email address');
      }
      if (!password || password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
      }
      if (!name || name.trim().length === 0) {
        throw new Error('Name is required');
      }

      const response = await account.create(ID.unique(), email, password, name);
      
      // Try to login after account creation, but don't fail if it doesn't work
      // The user can login manually
      try {
        await this.login(email, password);
      } catch (loginError) {
        // If login fails, return the created user anyway
        console.warn('Account created but auto-login failed:', loginError);
      }
      
      return response as User;
    } catch (error) {
      console.error('Error creating account:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to create account. Please try again.');
    }
  },

  async login(email: string, password: string): Promise<User> {
    try {
      if (!email || !email.includes('@')) {
        throw new Error('Invalid email address');
      }
      if (!password || password.length < 8) {
        throw new Error('Invalid password');
      }

      await account.createEmailPasswordSession(email, password);
      const user = await account.get();
      return user as User;
    } catch (error) {
      console.error('Error logging in:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to login. Please check your credentials and try again.');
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
    } catch {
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
