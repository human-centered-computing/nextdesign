import { Component } from '@angular/core';
import { ShellComponent } from './nextdesign/layout/shell.component';

@Component({
  selector: 'nd-root',
  standalone: true,
  imports: [ShellComponent],
  template: `<nd-shell />`
})
export class App {}

