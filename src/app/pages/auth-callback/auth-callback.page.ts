import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';

@Component({
  selector: 'nd-auth-callback-page',
  standalone: true,
  template: `
    <div class="nd-card" style="max-width:480px;margin:40px auto;text-align:center;">
      <h2>NextID SSO</h2>
      <p class="nd-muted" style="margin-top:8px">Authorization Code + PKCE (S256) session verified. Redirecting...</p>
    </div>
  `
})
export class AuthCallbackPageComponent implements OnInit {
  private readonly auth = inject(AuthSessionService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.auth.signIn();
    const target = this.auth.consumeReturnPath();
    void this.router.navigateByUrl(target);
  }
}

