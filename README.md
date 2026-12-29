<a name="create-super-turbo"></a>

<h1 align="center">
  <img src="docs/create-super-turbo.svg" width="100%" alt="Create Super Turbo | TypeScript apps in one Turborepo">
</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/create-super-turbo"><img src="https://img.shields.io/npm/v/create-super-turbo?color=cf495e" alt="Create Super Turbo on npm"></a>
  <a href="cli/src/template/base/turbo/package.json.ejs"><img src="https://img.shields.io/badge/templates-Node.js%2020.19%2B-357a57" alt="Workspace template on main requires Node.js 20.19 or newer"></a>
  <a href="cli/src/template/base"><img src="https://img.shields.io/badge/apps-TypeScript-3268a6" alt="TypeScript app templates"></a>
  <a href="cli/src/template/base/turbo/turbo.json.ejs"><img src="https://img.shields.io/badge/Turborepo-2-7254b0" alt="Turborepo 2"></a>
</p>

<p align="center">
  <a href="#quickstart"><strong>Quickstart</strong></a> ·
  <a href="#choose-your-apps">App options</a> ·
  <a href="#cli-examples">CLI examples</a> ·
  <a href="#workspace-layout">Workspace layout</a> ·
  <a href="#service-setup">Service setup</a> ·
  <a href="#contributing">Contributing</a>
</p>

**Create Super Turbo** generates a TypeScript monorepo with React, Next.js, Express or a combination of the three.
Choose the apps and libraries you need. The CLI writes the app code, shared packages and Turborepo tasks into a new directory.

## Quickstart

Start with a single React app and Vite. This example uses Node.js 22.12 or newer, `npx` and pnpm.
Run it in a directory that does not already contain a folder named `studio`.

```sh
npx create-super-turbo@latest studio --pnpm --react --noGit --noInstall
cd studio
pnpm install
pnpm --filter @repo/ui build
pnpm dev
```

The build step generates the shared component styles. Open the local URL printed by Vite. Click **Generate Random Number** on the starter page,
then edit `apps/react-app/src/App.tsx` and save to see the page update.
This example needs no database or sign-in credentials.

The `@latest` command uses the published npm package. The [templates on main](cli/src/template/base)
can differ from a release. To try the current source, [build the CLI locally](#contributing).

## Choose your apps

For custom app names and individual library choices, run the interactive setup.

```sh
npx create-super-turbo@latest
```

1. Enter a project name and choose pnpm, npm or Yarn.
2. Pick the apps to include and give each a unique name.
3. Press **Space** to select libraries for each app and **Enter** to confirm.
4. Choose whether to initialize Git, stage the generated files and install dependencies.

| App | Starting point | Optional libraries |
| --- | --- | --- |
| React with Vite | `src/App.tsx` | React Router, TanStack Query, Recoil, Tailwind CSS, shadcn/ui |
| Next.js with App Router | `src/app/page.tsx` | NextAuth, TanStack Query, Prisma, Tailwind CSS, shadcn/ui |
| Express | `src/index.ts` | CORS, Prisma |

The table reflects `main`. The npm 1.0.7 release also offers Recoil for Next.js.

Selecting shadcn/ui includes Tailwind CSS. Choose shadcn/ui for both frontends to share the same button component.
For an API you can try without PostgreSQL, choose Express and leave Prisma unchecked.
With the server running on its default port, `curl http://localhost:6969/api/v1/users` returns two sample users.

## CLI examples

Framework flags use the [default libraries](cli/src/types/cli.ts) for each selected app.
These examples generate files only, so you can inspect the workspace before installing dependencies.

```sh
# Generate React, Next.js and Express with all default libraries
npx create-super-turbo@latest full-stack --default --pnpm --noGit --noInstall

# Generate two React frontends and one Express API
npx create-super-turbo@latest portal --pnpm --react 2 --express 1 --noGit --noInstall
```

The second command creates `react-app-0`, `react-app-1` and `express-app-0` under `portal/apps/`.
For numbered apps, supply a positive whole number for every framework in the command.

| Option | Effect |
| --- | --- |
| `--react`, `--next`, `--express` | Include one app per flag, or give a count after the flag. |
| `-y`, `--default` | Generate all three apps. The default folder is `my-super-turbo` and the default package manager is npm. |
| `--pnpm`, `--npm`, `--yarn` | Choose one installed package manager. |
| `--noGit` | Skip Git initialization and staging. |
| `--noInstall` | Skip dependency installation in the generated workspace. |
| `-h`, `--help` · `-v`, `--version` | Show the available options or the CLI version. |

## Workspace layout

The `full-stack` example generates this structure. Custom projects include the packages required by your selections.

```text
full-stack/
├── apps/
│   ├── react-app/          Vite frontend
│   ├── next-app/           Next.js pages and auth route
│   └── express-app/        API and user routes
├── packages/
│   ├── ui/                 Shared shadcn/ui components
│   ├── config-tailwind/    Tailwind configuration
│   ├── store/              Recoil state for React
│   ├── db/                 Prisma schema and client
│   ├── eslint-config/      Lint rules
│   └── typescript-config/  TypeScript settings
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

Run commands from the generated workspace root. With pnpm, use `pnpm dev` to start all apps
or `pnpm --filter react-app dev` to start just the React frontend after building the shared CSS.
Use `pnpm build` and `pnpm lint` to run the corresponding tasks across packages that define them.

## Service setup

The `full-stack` and `portal` examples include Prisma. Run `pnpm install` in the generated workspace before configuring services.

**PostgreSQL and Prisma**

1. Set `DATABASE_URL` in `packages/db/.env` to a development PostgreSQL database.
2. Review the `User` model in `packages/db/prisma/schema.prisma`.
3. From the workspace root, run `pnpm --filter @repo/db db:migrate` to create and apply a development migration.
4. Run `pnpm --filter @repo/db db:generate` to generate the Prisma client.

**NextAuth**

The Next.js starter includes a credentials provider when you select NextAuth.
Replace the placeholder `NEXTAUTH_SECRET` in the app's `.env` and set `NEXTAUTH_URL` to the app's origin.
Implement credential verification in `src/utils/auth.ts` before testing sign-in.
The generated `authorize` function rejects attempts until you supply that logic.

## Contributing

Use pnpm 10.28.1 in a checkout of this repository. The test builds the CLI and generates a temporary
workspace with all three apps, without initializing Git or installing the generated apps' dependencies.

```sh
pnpm install --frozen-lockfile
pnpm --dir cli test
node cli/dist/index.js --help
```

To preview the local build, run this command from the repository root with a fresh directory name.

```sh
node cli/dist/index.js preview --pnpm --react --noGit --noInstall
```

The [prompt and flag parser](cli/src/runCli/index.ts) collects choices.
The [generator](cli/src/index.ts) renders [EJS templates](cli/src/template) and calls
[installers](cli/src/installer) to add shared packages and app-specific files.
The [scaffold test](cli/test/scaffold.test.cjs) checks the output. The [website](www) lives in a separate workspace.

[Contributing guide](contributing.md) · [Report an issue](https://github.com/super-turbo-stack/create-super-turbo/issues) · [Previous README](README-v1.md)
