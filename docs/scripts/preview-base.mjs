// Feature previews are served from a subfolder (/previews/<name>/). Astro prefixes its own
// assets and the sidebar with `base`, but not the root links written in pages and components,
// which would lead back to the live site. This adds the prefix to them in the built HTML.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export default function previewBase(base) {
	const prefix = base.replace(/\/$/, '');
	const attribute = /(\s(?:href|src|srcset|poster)=")(\/(?!\/)[^"]*)/g;
	const rewrite = (tag) =>
		tag.replace(attribute, (match, start, url) =>
			url === prefix || url.startsWith(`${prefix}/`) ? match : `${start}${prefix}${url}`
		);

	return {
		name: 'preview-base',
		hooks: {
			'astro:build:done': async ({ dir }) => {
				const root = fileURLToPath(dir);
				for (const file of await readdir(root, { recursive: true })) {
					if (!file.endsWith('.html')) continue;
					const path = join(root, file);
					const html = await readFile(path, 'utf8');
					// Only inside tags, so examples shown in the text stay as written.
					await writeFile(path, html.replace(/<[a-zA-Z][^>]*>/g, rewrite));
				}
			},
		},
	};
}
