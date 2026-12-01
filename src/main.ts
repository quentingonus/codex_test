import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet } from '@angular/router';

@Component({ template: '<h1>Angular fixture</h1>' })
class Home {}

@Component({ template: '<h1>Angular guide</h1>' })
class Guide {}

@Component({ selector: 'app-root', imports: [RouterOutlet], template: '<router-outlet />' })
class App {}

void bootstrapApplication(App, { providers: [provideRouter([
  { path: '', component: Home },
  { path: 'guide/start', component: Guide },
])] });
