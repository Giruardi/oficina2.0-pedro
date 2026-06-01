import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <-- Busca a classe AppComponent dentro do seu arquivo app.ts

bootstrapApplication(AppComponent, appConfig) // <-- Inicia usando o AppComponent
  .catch((err) => console.error(err));