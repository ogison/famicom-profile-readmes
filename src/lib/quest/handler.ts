import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getMessages } from './i18n';
import { generateMessageSvg, type SceneQuery } from './scenes';

/** Wrap a scene generator as a Vercel function */
export function createSceneHandler(generate: (query: SceneQuery) => string) {
  return function handler(req: VercelRequest, res: VercelResponse) {
    // Repeated parameters use the first value; empty ones fall back to the scene's default
    const query: SceneQuery = Object.fromEntries(
      Object.entries(req.query).map(([key, value]) => [
        key,
        (Array.isArray(value) ? value[0] : value) || undefined,
      ])
    );

    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');

    try {
      res.status(200).send(generate(query));
    } catch (error) {
      console.error('SVG generation error:', error);
      res.status(500).send(generateMessageSvg({ text: getMessages(query.lang).error }));
    }
  };
}
