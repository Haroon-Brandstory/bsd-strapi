import type { UserConfig } from 'vite';

// Workaround for blank admin on Strapi 5.51.x with @_sh/strapi-plugin-ckeditor.
// See: https://github.com/strapi/strapi/issues/27136
// Remove this file after upgrading past the upstream Vite optimizeDeps fix.
const KEEP_PREBUNDLED = ['@_sh/strapi-plugin-ckeditor', '@ckeditor/ckeditor5-react'];

export default (config: UserConfig) => {
  config.optimizeDeps = config.optimizeDeps ?? {};
  config.optimizeDeps.exclude = (config.optimizeDeps.exclude ?? []).filter(
    (dep) => !KEEP_PREBUNDLED.includes(dep)
  );

  return config;
};
