import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { singleSpaAngular } from 'single-spa-angular';
import { NgZone } from '@angular/core';
import { FooterComponent } from './app/footer/footer/footer.component';

const lifecycles = singleSpaAngular({
  bootstrapFunction: () => bootstrapApplication(FooterComponent), //Componente a importar
  template: '<app-footer></app-footer>', //selector de cada componente
  NgZone: NgZone,
});

export const { bootstrap, mount, unmount } = lifecycles;
