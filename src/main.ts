import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet } from '@angular/router';
import { IonApp, IonContent, provideIonicAngular } from '@ionic/angular';

@Component({ imports: [IonContent], template: '<ion-content><h1>Ionic Angular fixture</h1></ion-content>' })
class Home {}

@Component({ imports: [IonContent], template: '<ion-content><h1>Ionic Angular guide</h1></ion-content>' })
class Guide {}

@Component({ selector: 'app-root', imports: [IonApp, RouterOutlet], template: '<ion-app><router-outlet /></ion-app>' })
class App {}

void bootstrapApplication(App, { providers: [provideIonicAngular(), provideRouter([
  { path: '', component: Home },
  { path: 'guide/start', component: Guide },
])] });
