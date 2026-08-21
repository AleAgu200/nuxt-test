// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: ["@nuxt/content", "nuxt-studio"],
	content: {
		experimental: {
			sqliteConnector: "native",
		},
	},
	studio: {
		development: { sync: false },
		repository: {
			provider: "github", // 'github' or 'gitlab'
			owner: "AleAgu200",
			repo: "nuxt-test",
			branch: "main",
		},
	},
	nitro: {
		prerender: {
			// Pre-render the homepage
			routes: ["/"],
			// Then crawl all the links on the page
			crawlLinks: true,
		},
	},
	devtools: { enabled: true },
	compatibilityDate: "2024-04-03",
});
