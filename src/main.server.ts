// src/main.server.ts
// Simple bootstrap function for tooling. Return the AppComponent for inspection.
import { AppComponent } from './app/app';
import { appConfigServer } from './app/app.config.server';

export async function bootstrap() {
  return AppComponent;
}

// Default export is callable (some tools call default)
export default bootstrap;

// named export of providers (some tools inspect this)
export const providers = appConfigServer?.providers ?? [];