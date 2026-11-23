import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';

export type UserRole = 'admin' | 'member';

export interface SessionUser {
  name: string;
  email: string;
  role: UserRole;
}

interface StoredAccount extends SessionUser {
  password: string;
}

const ACCOUNTS_KEY = 'fitmaker.accounts';
const SESSION_KEY = 'fitmaker.session';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly user = signal<SessionUser | null>(null);
  private restored = false;

  readonly currentUser = this.user.asReadonly();
  readonly isLoggedIn = computed(() => this.user() !== null);
  readonly isAdmin = computed(() => this.user()?.role === 'admin');

  constructor() {
    afterNextRender(() => this.restore());
  }

  restore(): void {
    if (this.restored || !isPlatformBrowser(this.platformId)) {
      return;
    }
    this.restored = true;
    this.ensureAdminAccount();
    this.user.set(this.readSession());
  }

  signUp(name: string, email: string, password: string): string | null {
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (!trimmedName) {
      return 'Enter your name.';
    }
    const credentialsError = this.validateCredentials(normalizedEmail, password);
    if (credentialsError) {
      return credentialsError;
    }
    const accounts = this.readAccounts();
    if (accounts.some((account) => account.email === normalizedEmail)) {
      return 'An account with that email already exists. Log in instead.';
    }
    const role: UserRole = accounts.length === 0 ? 'admin' : 'member';
    accounts.push({ name: trimmedName, email: normalizedEmail, password, role });
    this.writeAccounts(accounts);
    this.persist({ name: trimmedName, email: normalizedEmail, role });
    return null;
  }

  logIn(email: string, password: string): string | null {
    const normalizedEmail = email.trim().toLowerCase();
    const credentialsError = this.validateCredentials(normalizedEmail, password);
    if (credentialsError) {
      return credentialsError;
    }
    this.ensureAdminAccount();
    const account = this.readAccounts().find((item) => item.email === normalizedEmail);
    if (!account) {
      return 'No account for that email. Sign up first.';
    }
    if (account.password !== password) {
      return 'That password does not match.';
    }
    this.persist({ name: account.name, email: account.email, role: account.role });
    return null;
  }

  updateProfile(name: string, email: string, currentPassword: string, nextPassword: string): string | null {
    const current = this.user();
    if (!current) {
      return 'Log in to update your profile.';
    }
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (!trimmedName) {
      return 'Enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return 'Enter a valid email.';
    }
    const accounts = this.readAccounts();
    const index = accounts.findIndex((account) => account.email === current.email);
    if (index < 0) {
      return 'Account not found. Log in again.';
    }
    const emailChanged = normalizedEmail !== current.email;
    const passwordChanged = nextPassword.length > 0;
    if ((emailChanged || passwordChanged) && accounts[index].password !== currentPassword) {
      return 'Current password does not match.';
    }
    if (passwordChanged && nextPassword.length < 6) {
      return 'New password must be at least 6 characters.';
    }
    if (emailChanged && accounts.some((account) => account.email === normalizedEmail)) {
      return 'An account with that email already exists.';
    }
    accounts[index] = {
      ...accounts[index],
      name: trimmedName,
      email: normalizedEmail,
      password: passwordChanged ? nextPassword : accounts[index].password,
    };
    this.writeAccounts(accounts);
    this.persist({ name: trimmedName, email: normalizedEmail, role: accounts[index].role });
    return null;
  }

  logOut(): void {
    this.user.set(null);
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    localStorage.removeItem(SESSION_KEY);
  }

  private persist(user: SessionUser): void {
    this.user.set(user);
    this.restored = true;
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  private validateCredentials(email: string, password: string): string | null {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Enter a valid email.';
    }
    if (password.length < 6) {
      return 'Password must be at least 6 characters.';
    }
    return null;
  }

  private ensureAdminAccount(): void {
    const accounts = this.readAccounts();
    if (accounts.length === 0) {
      return;
    }
    if (accounts.some((account) => account.role === 'admin')) {
      return;
    }
    accounts[0] = { ...accounts[0], role: 'admin' };
    this.writeAccounts(accounts);
  }

  private readSession(): SessionUser | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    try {
      const parsed = JSON.parse(raw) as Partial<SessionUser>;
      if (typeof parsed.name === 'string' && typeof parsed.email === 'string') {
        const account = this.readAccounts().find((item) => item.email === parsed.email);
        return {
          name: parsed.name,
          email: parsed.email,
          role: account?.role ?? parsed.role ?? 'member',
        };
      }
    } catch {
      return null;
    }
    return null;
  }

  private readAccounts(): StoredAccount[] {
    if (!isPlatformBrowser(this.platformId)) {
      return [];
    }
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw) as Partial<StoredAccount>[];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed
        .filter(
          (account): account is StoredAccount =>
            typeof account.name === 'string' &&
            typeof account.email === 'string' &&
            typeof account.password === 'string',
        )
        .map((account) => ({
          name: account.name,
          email: account.email,
          password: account.password,
          role: account.role === 'admin' ? 'admin' : 'member',
        }));
    } catch {
      return [];
    }
  }

  private writeAccounts(accounts: StoredAccount[]): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }
}
