/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_APP_URL?: string;
  readonly VITE_CONTACT_FORM_URL?: string;
  readonly VITE_CONTACT_EMAIL?: string;
}

declare const __BUILD_YEAR__: number;
