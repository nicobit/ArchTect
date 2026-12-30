// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import previewBase from './scripts/preview-base.mjs';

// Set by the feature preview workflow, e.g. /previews/my-feature/. Unset for the live site.
const base = process.env.DOCS_BASE;

// https://astro.build/config
export default defineConfig({
	site: 'https://archstudio.io',
	// Pages that moved: keep old links working.
	redirects: {
		'/editing': '/canvas/',
		'/editing/canvas': '/canvas/',
		'/editing/manual-layout': '/canvas/layout/',
		'/editing/view-settings': '/canvas/layout/',
		'/editing/inspector': '/portal-guide/inspector/',
		'/portal-guide/canvas-and-dsl': '/canvas/',
		'/portal-guide/keyboard-shortcuts': '/reference/keyboard-shortcuts/',
	},
	base,
	integrations: [
		starlight({
			title: 'ArchTect Docs',
			// Keeps search engines away from previews.
			head: base ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }] : [],
			description: 'Documentation for ArchTect — the visual, AI-assisted Structurizr DSL editor',
			logo: {
				light: './src/assets/archtect_logo_horizontal.svg',
				dark: './src/assets/archtect_logo_horizontal_dark.svg',
				replacesTitle: true,
			},
			favicon: '/archtect_favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/nicobit/Archtect' }],
			customCss: [
				'@fontsource/inter/400.css',
				'@fontsource/inter/500.css',
				'@fontsource/inter/600.css',
				'@fontsource/inter/700.css',
				'@fontsource/inter/800.css',
				'./src/styles/custom.css',
			],
			components: {
				Hero: './src/components/Hero.astro',
				Sidebar: './src/components/Sidebar.astro',
				PageFrame: './src/components/PageFrame.astro',
				Head: './src/components/Head.astro',
			},
			expressiveCode: {
				shiki: {
					// Structurizr DSL has no dedicated grammar; HCL's `block "type" "name" { key = value }`
					// shape is the closest existing match for readable highlighting.
					langAlias: { dsl: 'hcl' },
				},
			},
			sidebar: [
				{
					label: 'Overview',
					items: [
						{ label: 'Overview', slug: 'overview' },
						{ label: 'Why ArchTect', slug: 'why-archtect' },
						{ label: 'Structurizr DSL or CALM', slug: 'choose-a-format' },
					],
				},
				{
					label: 'Getting Started',
					items: [{ autogenerate: { directory: 'getting-started' } }],
				},
				{
					label: 'Canvas',
					items: [
						{ label: 'Overview', slug: 'canvas' },
						{ label: 'Move around and select', slug: 'canvas/move-and-select' },
						{ label: 'Add and connect', slug: 'canvas/add-and-connect' },
						{ label: 'Explore levels', slug: 'canvas/explore-levels' },
						{ label: 'Edit', slug: 'canvas/edit' },
						{ label: 'Layout', slug: 'canvas/layout' },
						{ label: 'Themes', slug: 'editing/themes' },
					],
				},
				{
					label: 'Portal Guide',
					items: [{ autogenerate: { directory: 'portal-guide' } }],
				},
				{
					label: 'Structurizr DSL',
					items: [{ autogenerate: { directory: 'modeling' } }],
				},
				{
					label: 'FINOS CALM',
					items: [
						{ label: 'Overview', slug: 'calm' },
						{ label: 'Your first CALM architecture', slug: 'calm/first-architecture' },
						{ label: 'Editing', slug: 'calm/editing' },
						{ label: 'Checking and comparing', slug: 'calm/governance' },
						{ label: 'Reference', slug: 'calm/reference' },
					],
				},
				{
					label: 'Export & Documentation',
					items: [{ autogenerate: { directory: 'export' } }],
				},
				{
					label: 'VS Code Extension',
					items: [{ autogenerate: { directory: 'vscode-extension' } }],
				},
				{
					label: 'Plugins',
					items: [{ autogenerate: { directory: 'plugins' } }],
				},
				{
					label: 'Troubleshooting',
					items: [{ autogenerate: { directory: 'troubleshooting' } }],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Contributing',
					items: [{ autogenerate: { directory: 'contributing' } }],
				},
				{
					label: 'Changelog',
					items: [{ label: 'Changelog', slug: 'changelog' }],
				},
			],
		}),
		...(base ? [previewBase(base)] : []),
	],
});
