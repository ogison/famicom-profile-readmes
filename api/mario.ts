import type { VercelRequest, VercelResponse } from '../src/lib/vercel';
import {
  generateMarioSvg,
  defaultMarioOptions,
  getSkillIconName,
  parseSkills,
  type MarioSvgOptions,
} from '../src/lib/generateMarioSvg';

type Theme = MarioSvgOptions['skillIconsTheme'];

/** A slow icon should not hold up the whole image */
const FETCH_TIMEOUT_MS = 5000;

/**
 * Fetch an icon from skillicons.dev. Returns null if it has no such icon, throws if the request fails
 */
async function fetchSkillIcon(iconName: string, theme: Theme): Promise<string | null> {
  // An empty name is an error there, and "all" is every icon in one image
  if (iconName === '' || iconName === 'all') {
    return null;
  }

  const response = await fetch(`https://skillicons.dev/icons?i=${iconName}&theme=${theme}`, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch icon: ${response.status}`);
  }

  // Unknown names also return 200, with the word "undefined" where the icon's own <svg> would be
  const svg = await response.text();
  return (svg.match(/<svg/g) ?? []).length > 1 ? svg : null;
}

/**
 * Fetch the icons of all skills in parallel, each distinct icon once
 */
async function fetchSkillIcons(skills: string[], theme: Theme) {
  const icons = new Map<string, string>();
  let hasFailure = false;

  await Promise.all(
    Array.from(new Set(skills.map(getSkillIconName)), async (iconName) => {
      try {
        const svg = await fetchSkillIcon(iconName, theme);
        if (svg) {
          icons.set(iconName, svg);
        }
      } catch (error) {
        console.error(`Failed to fetch skill icon ${iconName}:`, error);
        hasFailure = true;
      }
    })
  );

  return { icons, hasFailure };
}

/**
 * GitHub Octocat-style SVG generation API endpoint (Famicom-style pixel art animation)
 *
 * Usage example:
 * GET /api/mario?text=FULL+STACK+DEVELOPER&skills=React,Vue,Java,Python&bg=5C94FC
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const { text, fontSize, color, bg, skills, font, useSkillIcons, skillIconsTheme } = req.query;

    // Parse parameters
    // Note: width/height are fixed at 400x250 (user cannot customize)
    const options: MarioSvgOptions = {
      text: parseString(text) || defaultMarioOptions.text,
      fontSize: parseNumber(fontSize) || defaultMarioOptions.fontSize,
      width: 400,
      height: 250,
      color: parseString(color) || defaultMarioOptions.color,
      bg: parseString(bg) || defaultMarioOptions.bg,
      skills: parseString(skills) || defaultMarioOptions.skills,
      font: parseString(font) || defaultMarioOptions.font,
      useSkillIcons: parseBoolean(useSkillIcons) ?? defaultMarioOptions.useSkillIcons,
      skillIconsTheme: parseString(skillIconsTheme) === 'light' ? 'light' : 'dark',
    };

    // When using skillicons.dev, fetch each icon as SVG content
    let maxAge = 3600;
    if (options.useSkillIcons) {
      const { icons, hasFailure } = await fetchSkillIcons(
        parseSkills(options.skills),
        options.skillIconsTheme
      );
      options.skillIconSvgs = icons;
      // Try again soon instead of serving an image with missing icons for an hour
      if (hasFailure) {
        maxAge = 60;
      }
    }

    // Generate SVG
    const svg = generateMarioSvg(options);

    // Set response headers
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.setHeader('Cache-Control', `public, max-age=${maxAge}, s-maxage=${maxAge}`);

    // Return SVG
    res.status(200).send(svg);
  } catch (error) {
    console.error('SVG generation error:', error);
    res.status(500).send(generateErrorSvg('Internal Server Error'));
  }
}

/**
 * Parse query parameter as string
 */
function parseString(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

/**
 * Parse query parameter as number
 */
function parseNumber(value: string | string[] | undefined): number | undefined {
  const str = parseString(value);
  if (str === undefined) {
    return undefined;
  }
  const num = parseInt(str, 10);
  return isNaN(num) ? undefined : num;
}

/**
 * Parse query parameter as boolean
 */
function parseBoolean(value: string | string[] | undefined): boolean | undefined {
  const str = parseString(value);
  if (str === undefined) {
    return undefined;
  }
  return str === 'true' || str === '1';
}

/**
 * Generate error display SVG
 */
function generateErrorSvg(message: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="50">
  <rect width="100%" height="100%" fill="#1a1a1a"/>
  <text x="50%" y="50%" fill="#ff0000" font-family="monospace" font-size="14" text-anchor="middle" dominant-baseline="middle">
    Error: ${message}
  </text>
</svg>`;
}
