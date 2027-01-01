# LaunchLeg website

The website of [LaunchLeg](https://github.com/LaunchLeg/launcher), an open-source
game launcher for Windows and Linux: **<https://launchleg.simonb50.xyz/>**

It is one page, and a small one that opens shared games, built with Vite, React and TypeScript. The blocks are drawn on
canvases by a small isometric engine, and most of them move as the page scrolls.

## Work on it

You need Node 22.12 or newer and Yarn 1.

```sh
yarn install
yarn dev        # the page, reloading as you edit
yarn lint       # check the code; yarn format fixes what it can
yarn build      # check the types and build into dist/
yarn preview    # serve the built page
```

`yarn build` also writes the page's text into `dist/index.html`, so it shows
before the scripts load. Because of that, code that needs a browser (`window`,
canvases) belongs in effects, not in a component's render or at the top of a
module.

## Where things are

| Folder | What's in it |
| --- | --- |
| `src/sections/` | The parts of the page, top to bottom, with their texts |
| `src/scenes/` | The block scenes, such as the platform at the top |
| `src/iso/` | The engine that moves and draws the blocks |
| `src/scroll/` | What ties motion to scrolling |
| `src/window/` | The picture of the launcher's window, with made-up games |
| `open.html`, `src/open.ts` | `/open#apps/<game>`, the page behind the links players share |
| `src/links.ts` | Addresses of the launcher's repository and docs |
| `src/style.css` | Colours and layout |

Colours, the logo and how blocks may look follow the launcher's
[branding](https://github.com/LaunchLeg/launcher/tree/main/branding). The page
respects the system's reduced motion setting, so new motion should too:
`isStill()` in `src/iso/scene.ts` tells whether it is on.

## Publishing

Every push to `main` puts the site on GitHub Pages
([`pages.yaml`](.github/workflows/pages.yaml)). The domain is set in the
repository's Pages settings; the full address is also in `index.html`, for link
previews and search engines.
