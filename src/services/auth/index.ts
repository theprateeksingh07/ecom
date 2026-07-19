export interface AuthUser {
  id: string;
  email: string;
  name: string;
  tier: 'Standard' | 'Bronze' | 'Silver' | 'Gold';
}

export interface AuthAdapter {
  signIn(email: string): Promise<AuthUser>;
  signOut(): Promise<void>;
  getCurrentSession(): Promise<AuthUser | null>;
}

export class LocalAuthAdapter implements AuthAdapter {
  private currentUser: AuthUser | null = null;

  async signIn(email: string): Promise<AuthUser> {
    const user: AuthUser = {
      id: `usr-${Math.random().toString(36).substring(2, 9)}`,
      email,
      name: email.split('@')[0] || 'Alexander Vance',
      tier: 'Gold',
    };
    this.currentUser = user;
    return user;
  }

  async signOut(): Promise<void> {
    this.currentUser = null;
  }

  async getCurrentSession(): Promise<AuthUser | null> {
    return this.currentUser;
  }
}

export const activeAuthAdapter: AuthAdapter = new LocalAuthAdapter();
