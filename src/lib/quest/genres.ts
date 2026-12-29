/**
 * Sorts skills into genres. Each genre has its own attack animation in spells.ts.
 */

import { COLORS } from './pixel';

export type Genre =
  'language' | 'frontend' | 'backend' | 'database' | 'cloud' | 'tool' | 'design' | 'ai' | 'app';

/** Used when a skill has no brand color, or one too dark to see */
export const GENRE_COLORS: Record<Genre, string> = {
  language: COLORS.orange,
  frontend: COLORS.sky,
  backend: COLORS.gold,
  database: '#5890F0',
  cloud: '#88D8F8',
  tool: COLORS.lime,
  design: '#F858B0',
  ai: '#A880F8',
  app: '#F88030',
};

/** Lowercase names without spaces or punctuation, except + and # */
const MEMBERS: Record<Genre, string> = {
  language: `typescript ts javascript js python java go golang rust php ruby c c++ cpp c# cs scala
    elixir haskell clojure perl lua r dart crystal nim zig ocaml fortran v webassembly regex latex
    markdown solidity erlang julia cobol sql`,
  frontend: `react vue vuejs angular svelte html css nextjs next nuxtjs nuxt astro gatsby remix
    solidjs preact alpinejs ember lit htmx jquery redux pinia tailwind tailwindcss bootstrap sass
    less materialui mui vuetify styledcomponents emotion windicss threejs d3 pug babel webpack vite
    rollupjs`,
  backend: `node nodejs express nestjs django flask fastapi rails rubyonrails laravel spring
    springboot dotnet .net actix rocket ktor hibernate adonisjs elysia deno bun graphql apollo kafka
    rabbitmq rxjs wordpress discordjs hono grpc`,
  database: `mysql postgresql postgres mongodb redis sqlite cassandra dynamodb elasticsearch prisma
    sequelize supabase firebase appwrite planetscale mariadb oracle neo4j bigquery snowflake`,
  cloud: `aws gcp googlecloud azure docker kubernetes k8s terraform ansible cloudflare digitalocean
    heroku vercel netlify nginx openshift linux ubuntu debian arch kali redhat windows apple macos
    raspberrypi prometheus grafana sentry datadog`,
  tool: `git github gitlab githubactions jenkins jest vitest cypress selenium playwright postman
    vscode vscodium vim neovim emacs sublime atom idea webstorm phpstorm pycharm clion rider eclipse
    visualstudio replit bash powershell npm yarn pnpm maven gradle gulp notion obsidian discord slack
    jira`,
  design: 'figma photoshop illustrator xd aftereffects blender sketch canva premiere',
  ai: `tensorflow pytorch scikitlearn opencv keras pandas numpy jupyter huggingface langchain claude
    openai chatgpt gemini copilot llm ai ml machinelearning`,
  app: `swift swiftui kotlin flutter reactnative android ios androidstudio xcode electron tauri qt
    unity unreal unrealengine godot gamemakerstudio expo`,
};

const GENRE_BY_NAME = new Map(
  Object.entries(MEMBERS).flatMap(([genre, names]) =>
    names.split(/\s+/).map((name): [string, Genre] => [name, genre as Genre])
  )
);

export interface Skill {
  name: string;
  genre: Genre;
}

/** Parse "React" or, to choose the genre by hand, "MyLibrary:frontend" */
export function parseSkill(entry: string): Skill {
  const colon = entry.lastIndexOf(':');
  const suffix = entry
    .slice(colon + 1)
    .trim()
    .toLowerCase();
  if (colon > 0 && Object.keys(MEMBERS).includes(suffix)) {
    return { name: entry.slice(0, colon).trim(), genre: suffix as Genre };
  }
  const key = entry.toLowerCase().replace(/[^a-z0-9+#]/g, '');
  return { name: entry, genre: GENRE_BY_NAME.get(key) ?? 'tool' };
}
