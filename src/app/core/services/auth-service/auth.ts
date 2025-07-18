import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
// import { HttpClient } from '@angular/common/http';
// import { catchError, tap } from 'rxjs/operators';

export interface User {
  role: string;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);
  private currentUser = new BehaviorSubject<User | null>(null);

  // constructor(private http: HttpClient) {
  constructor() {
    // Uncomment when backend is ready:
    // this.checkSession().subscribe();
  }

  /**
   * 🟢 MOCK: Simulates login with role
   * 🔵 REAL: Replace with backend login call that sets cookie/token
   */
  login(role: string): Observable<boolean> {
    // MOCK login (for testing before backend is ready)
    const user: User = { role, name: `${role} User` };
    this.loggedIn.next(true);
    this.currentUser.next(user);
    return of(true);

    /**
     * 🔵 Uncomment for real backend login later
     * return this.http.post<User>('/api/auth/login', { username, password }).pipe(
     *   tap(user => {
     *     this.loggedIn.next(true);
     *     this.currentUser.next(user);
     *   }),
     *   catchError(() => {
     *     this.loggedIn.next(false);
     *     this.currentUser.next(null);
     *     return of(false);
     *   })
     * );
     */
  }

  /**
   * ✅ Logout the user (clear state)
   * 🔵 In real case, also call backend to remove session or token
   */
  logout(): void {
    this.loggedIn.next(false);
    this.currentUser.next(null);

    // Uncomment when backend supports logout endpoint:
    // return this.http.post('/api/auth/logout', {}).pipe(...);
  }

  /**
   * ✅ Used in guards and components
   */
  isLoggedIn(): boolean {
    return this.loggedIn.getValue();
  }

  getUserRole(): string | null {
    return this.currentUser.getValue()?.role ?? null;
  }

  isLoggedIn$(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  getUser$(): Observable<User | null> {
    return this.currentUser.asObservable();
  }

  /**
   * 🟢 MOCK: Finalize login after redirect (just pretend success)
   * 🔵 REAL: Called after Nafath or OAuth redirect (sets session, gets user)
   */
  finalizeLogin(): Observable<boolean> {
    // MOCK version
    this.loggedIn.next(true);
    this.currentUser.next({ name: 'Mock User', role: 'instructor' });
    return of(true);

    /**
     * 🔵 REAL version (backend validates cookie/session and returns user)
     * return this.http.get<User>('/api/auth/finalize').pipe(
     *   tap(user => {
     *     this.loggedIn.next(true);
     *     this.currentUser.next(user);
     *   }),
     *   catchError(() => {
     *     this.loggedIn.next(false);
     *     this.currentUser.next(null);
     *     return of(false);
     *   })
     * );
     */
  }

  /**
   * 🔵 REAL ONLY: Check session on app start (e.g., from cookie)
   */
  // checkSession(): Observable<boolean> {
  //   return this.http.get<User>('/api/auth/session').pipe(
  //     tap(user => {
  //       this.loggedIn.next(true);
  //       this.currentUser.next(user);
  //     }),
  //     catchError(() => {
  //       this.loggedIn.next(false);
  //       this.currentUser.next(null);
  //       return of(false);
  //     })
  //   );
  // }

  /**
   * 🔵 REAL ONLY: Starts Nafath login redirect
   */
  startNafathLogin(): void {
    // Only needed when backend has Nafath integration
    window.location.href = '/api/auth/nafath/login';
  }
}
