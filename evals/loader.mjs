// Lets plain Node run the site's TypeScript files, including "@/..." imports.
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const src = pathToFileURL(`${process.cwd()}/src/`).href;

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) return next(`${src}${specifier.slice(2)}.ts`, context);
    if (/^\.\.?\//.test(specifier) && context.parentURL?.startsWith(src)) return next(`${specifier}.ts`, context);
    return next(specifier, context);
  },
});
