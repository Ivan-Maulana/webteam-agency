/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TAWKTO_PROPERTY_ID?: string;
  readonly VITE_TAWKTO_WIDGET_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
