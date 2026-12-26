const REPOSITORY = "https://github.com/LaunchLeg/launcher";
const docs = (page: string) => `${REPOSITORY}/blob/main/docs/${page}`;

export const LINKS = {
	source: REPOSITORY,
	issues: `${REPOSITORY}/issues`,
	license: `${REPOSITORY}/blob/main/LICENSE`,
	releases: `${REPOSITORY}/releases/latest`,
	docs: docs("README.md"),
	gettingStarted: docs("guide/getting-started.md"),
	troubleshooting: docs("guide/troubleshooting.md"),
	firstRegistry: docs("registry/first-registry.md"),
	branding: docs("branding/README.md"),
};
