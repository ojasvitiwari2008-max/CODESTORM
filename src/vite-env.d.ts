/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CLIST_CLIENT_ID: string
  readonly VITE_CLIST_REDIRECT_URI: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
