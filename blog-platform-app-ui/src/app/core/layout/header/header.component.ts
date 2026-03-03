import {Component, inject, signal} from '@angular/core';
import {AuthStateService} from '@state/auth-state.service';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  authState = inject(AuthStateService);
  router = inject(Router);

  currentUser = this.authState.currentUser;
  isLoggedIn = this.authState.isLoggedIn;
  displayName = this.authState.displayName;


  logout(): void {
    this.authState.logout();
    this.router.navigateByUrl('/auth/login');
  }

  isMobileMenuOpen = signal(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

}
