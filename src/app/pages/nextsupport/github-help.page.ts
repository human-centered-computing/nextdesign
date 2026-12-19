import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'nd-nextsupport-github-help',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './github-help.page.html',
  styleUrl: './github-help.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GitHubHelpPageComponent {}
