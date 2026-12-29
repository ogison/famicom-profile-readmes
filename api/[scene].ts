import type { VercelRequest, VercelResponse } from '../src/lib/vercel';
import { createSceneHandler } from '../src/lib/quest/handler';
import { generateLinkSvg } from '../src/lib/quest/links';
import {
  generateBossSvg,
  generateChestSvg,
  generateCommandSvg,
  generateEndingSvg,
  generateMessageSvg,
  generateSaveSvg,
  generateStatusSvg,
  generateTitleSvg,
} from '../src/lib/quest/scenes';
import { generateSkillsSvg } from '../src/lib/quest/skills';
import { generateTalkSvg } from '../src/lib/quest/talk';

/**
 * Every quest scene, served from one function: Vercel's Hobby plan allows 12 functions per
 * deployment, and each file in api/ counts as one
 */
const HANDLERS = new Map(
  Object.entries({
    title: generateTitleSvg,
    message: generateMessageSvg,
    status: generateStatusSvg,
    skills: generateSkillsSvg,
    talk: generateTalkSvg,
    link: generateLinkSvg,
    chest: generateChestSvg,
    command: generateCommandSvg,
    save: generateSaveSvg,
    boss: generateBossSvg,
    ending: generateEndingSvg,
  }).map(([scene, generate]) => [scene, createSceneHandler(generate)])
);

export default function handler(req: VercelRequest, res: VercelResponse) {
  const handle = HANDLERS.get(String(req.query.scene));
  if (!handle) {
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.status(404).send(generateMessageSvg({ text: '404 NOT FOUND' }));
    return;
  }
  handle(req, res);
}
