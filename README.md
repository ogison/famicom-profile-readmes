# Famicom Profile READMEs

English | [日本語](README.ja.md)

Turn your GitHub profile into an 8-bit RPG. This API returns Famicom-style animated SVGs that you place in a README as ordinary images, with no JavaScript. The [generator](https://famicom-profile-readmes.vercel.app/) builds the code from a form.

<p align="center">
  <picture><img src="https://famicom-profile-readmes.vercel.app/api/title?char=hero&amp;name=YOUR+NAME&amp;title=QUEST" width="768" alt="YOUR NAME QUEST" /></picture>
</p>

- [Design gallery](#design-gallery)
- [Set up your profile](#set-up-your-profile)
- [Keep it up to date](#keep-it-up-to-date)
- [Parameters](#parameters)
- [Run your own server](#run-your-own-server)
- [Development](#development)

## Design gallery

### Quest screens

<table>
  <tr>
    <td align="center" valign="top"><b>Title screen</b><br /><code>/api/title</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/title?char=hero&amp;name=YOUR+NAME&amp;title=QUEST" width="400" alt="Title screen" /></picture><br />The opening. Put it at the top</td>
    <td align="center" valign="top"><b>Ending</b><br /><code>/api/ending</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/ending?char=hero" width="400" alt="Ending" /></picture><br />Staff roll, then CONTINUE?</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>Status</b><br /><code>/api/status</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?lang=en&amp;char=hero&amp;name=YOUR+NAME" width="400" alt="Status" /></picture><br />Level, HP and equipped tech</td>
    <td align="center" valign="top"><b>Skill battle</b><br /><code>/api/skills</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/skills?lang=en&amp;char=hero&amp;skills=TypeScript,React,Node,PostgreSQL,Docker,Git,Figma,TensorFlow,Swift" width="400" alt="Skill battle" /></picture><br />Each skill attacks in the style of its genre</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>Contact</b><br /><code>/api/talk</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/talk?lang=en&amp;char=hero" width="400" alt="Contact" /></picture><br />A bird delivers a letter</td>
    <td align="center" valign="top"><b>Treasure chest</b><br /><code>/api/chest</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/chest?lang=en&amp;char=hero" width="400" alt="Treasure chest" /></picture><br />Reward for the hidden command. Empty!</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>Boss battle</b><br /><code>/api/boss</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/boss?lang=en&amp;char=hero&amp;hp=412&amp;maxHp=999&amp;damage=128" width="400" alt="Boss battle" /></picture><br />Show a goal as the boss HP</td>
    <td align="center" valign="top"><b>Message</b><br /><code>/api/message</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/message?text=Welcome+traveler!,This+is+a+village+of+devs." width="400" alt="Message" /></picture><br />Typed text, up to 4 lines</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>Command</b><br /><code>/api/command</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/command?text=SEARCH&amp;hint=%3F%3F%3F" width="400" alt="Command" /></picture><br />Menu row to click open</td>
    <td align="center" valign="top"><b>Save slot</b><br /><code>/api/save</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/save?no=1&amp;name=project-a&amp;lv=30&amp;text=Defend+the+API&amp;clear=true" width="400" alt="Save slot" /></picture><br />One per repository, with a link</td>
  </tr>
</table>

### Example profile

<p align="center">
  <a href="https://github.com/ogison"><img src="https://famicom-profile-readmes.vercel.app/api/title?char=hero&amp;name=OGISON&amp;title=QUEST" width="400" alt="ogison's profile" /></a>
</p>

[github.com/ogison](https://github.com/ogison) is a real profile built from these screens. For a finished example to copy, open the [English](examples/quest-profile/README.en.md) or [Japanese](examples/quest-profile/README.md) version.

### Characters

Add `char` to any screen that shows a character.

<table>
  <tr>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?lang=en&amp;char=hero&amp;name=HERO" width="260" alt="HERO" /></picture><br /><code>char=hero</code></td>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?lang=en&amp;char=mage&amp;name=MAGE" width="260" alt="MAGE" /></picture><br /><code>char=mage</code></td>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?lang=en&amp;char=warrior&amp;name=WARRIOR" width="260" alt="WARRIOR" /></picture><br /><code>char=warrior</code></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?lang=en&amp;char=ninja&amp;name=NINJA" width="260" alt="NINJA" /></picture><br /><code>char=ninja</code></td>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?lang=en&amp;char=fighter&amp;name=FIGHTER" width="260" alt="FIGHTER" /></picture><br /><code>char=fighter</code></td>
  </tr>
</table>

### Contact buttons

GitHub allows one link per image, so each contact is its own `/api/link` button.

<table>
  <tr>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=x" width="120" alt="x" /></picture><br /><code>icon=x</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=mail" width="120" alt="mail" /></picture><br /><code>icon=mail</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=github" width="120" alt="github" /></picture><br /><code>icon=github</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=web" width="120" alt="web" /></picture><br /><code>icon=web</code></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=linkedin" width="120" alt="linkedin" /></picture><br /><code>icon=linkedin</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=discord" width="120" alt="discord" /></picture><br /><code>icon=discord</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=youtube" width="120" alt="youtube" /></picture><br /><code>icon=youtube</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=instagram" width="120" alt="instagram" /></picture><br /><code>icon=instagram</code></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=bluesky" width="120" alt="bluesky" /></picture><br /><code>icon=bluesky</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=zenn" width="120" alt="zenn" /></picture><br /><code>icon=zenn</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=qiita" width="120" alt="qiita" /></picture><br /><code>icon=qiita</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?lang=en&amp;icon=note" width="120" alt="note" /></picture><br /><code>icon=note</code></td>
  </tr>
</table>

## Set up your profile

1. Create a **public** repository with the same name as your GitHub username, and add a `README.md` to it. GitHub shows that file on your profile page.
2. Copy the contents of [examples/quest-profile/README.en.md](examples/quest-profile/README.en.md) into it.
3. Replace the sample values:

   | Find                                  | Replace with                                    |
   | ------------------------------------- | ----------------------------------------------- |
   | `YOUR+NAME`, `YOUR NAME`              | Your name in the images and in their `alt` text |
   | `YOUR_NAME`                           | Your username in the links to GitHub and X      |
   | `you@example.com`                     | Your email address, or delete that button       |
   | `char=hero`                           | Another character, such as `char=ninja`         |
   | `project-a`, `project-b`, `project-c` | Your repositories                               |
   | `skills=...`, `weapon=...`, `job=...` | Your skills, equipment and job                  |

4. Delete the screens you do not need, then commit.

**One language or two?** For English only, delete the line with the `LANGUAGE` command. For both, also copy the [Japanese example](examples/quest-profile/README.md) as `README.ja.md`, and make the two `LANGUAGE` links point to `README.md` and `README.ja.md`.

### Writing the URLs

The [generator](https://famicom-profile-readmes.vercel.app/) writes the URL and the README code for you. To write or edit a URL by hand:

| To write                                             | Use                                      |
| ---------------------------------------------------- | ---------------------------------------- |
| A space                                              | `+`                                      |
| The `&` between parameters, inside `<img src="...">` | `&amp;`                                  |
| `+`, `#` or `&` as text, as in C++ and C#            | `%2B`, `%23`, `%26`                      |
| Japanese and other non-ASCII text                    | Its encoded form, from the command below |

```bash
node -p "encodeURIComponent('はなす')"
```

A comma starts a new line or a new item. To show a comma inside a text, write the full-width `，`, which is drawn as a normal comma. Hangul and most simplified Chinese characters are not supported and appear as `?`.

### Clicking an image

GitHub links every image to its own file, so a click opens a new tab. Put the image inside `<picture>` to prevent this. An image that already has a link of its own, such as a contact button, does not need it.

To make a menu that opens on click, put a `command` image in `<summary>`:

```markdown
<details>
<summary><picture><img src="https://famicom-profile-readmes.vercel.app/api/command?lang=en&amp;text=TALK" width="90%" alt="TALK" /></picture></summary>

<picture><img src="https://famicom-profile-readmes.vercel.app/api/talk?lang=en&amp;char=hero" width="768" alt="Contact" /></picture>

</details>
```

## Keep it up to date

Everything on the screens is in the image URLs. To update your profile, edit the URL in your README and commit.

| When                        | Change                                                            |
| --------------------------- | ----------------------------------------------------------------- |
| You learned something       | Add it to `skills`, and raise `lv` and `exp` in `status`          |
| You made progress on a goal | Lower `hp` in `boss`, and set `damage` to the progress you made   |
| You reached the goal        | Set `hp=0`, then start the next one with a new `boss` and `maxHp` |
| You started a project       | Add a `save` image that links to the repository                   |
| You finished a project      | Add `clear=true` to its `save`                                    |
| Your contacts changed       | Edit the `link` buttons and their links                           |
| You want a new look         | Replace every `char=...`                                          |

For example, if the goal is 100 commits and 30 are done, use `maxHp=100&hp=70&damage=30`.

### If something looks wrong

| Problem                                     | What to do                                                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| The image is broken                         | Open its URL in a browser. A 404 means the endpoint name is wrong or not deployed yet                                                 |
| A value is ignored                          | Check the spelling, including capitals as in `maxHp`, and that `&amp;` separates the parameters                                       |
| Text is cut off                             | It is over the length in [Parameters](#parameters)                                                                                    |
| Clicking an image opens a new tab           | Put the image inside `<picture>`, as in [Clicking an image](#clicking-an-image)                                                       |
| A design change on the server does not show | Images are cached for an hour. If it is still old after that, run `curl -X PURGE` on the image's `camo.githubusercontent.com` address |

## Parameters

All parameters are optional. Text over the listed length is cut off. Default texts are those of `lang=en`.

#### `/api/title`

| Parameter | Description                                          | Default     |
| --------- | ---------------------------------------------------- | ----------- |
| `name`    | Your name (28 characters)                            | `YOUR NAME` |
| `title`   | Large title (28 characters)                          | `QUEST`     |
| `char`    | Character: `hero` `mage` `warrior` `ninja` `fighter` | `hero`      |

#### `/api/message`

| Parameter | Description                                         | Default    |
| --------- | --------------------------------------------------- | ---------- |
| `text`    | Up to 4 lines of 28 characters, separated by commas | A greeting |
| `lang`    | Fixed wording: `ja` or `en`                         | `ja`       |

#### `/api/status`

| Parameter                        | Description                                          | Default                              |
| -------------------------------- | ---------------------------------------------------- | ------------------------------------ |
| `name`                           | Your name (12 characters)                            | `YOUR NAME`                          |
| `job`                            | Job title (17 characters)                            | `ENGINEER`                           |
| `lv`                             | Level, up to 99                                      | `28`                                 |
| `hp` `maxHp`                     | HP and its maximum, up to 999                        | `80` `100`                           |
| `mp` `maxMp`                     | MP and its maximum, up to 999                        | `40` `100`                           |
| `exp` `gold`                     | Experience and money                                 | `1024` `256`                         |
| `weapon` `armor` `shield` `item` | Equipment (18 characters)                            | `TYPESCRIPT` `REACT` `JEST` `DOCKER` |
| `char`                           | Character: `hero` `mage` `warrior` `ninja` `fighter` | `hero`                               |
| `lang`                           | Fixed wording: `ja` or `en`                          | `ja`                                 |

#### `/api/skills`

| Parameter | Description                                                                                                                                                       | Default                          |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `skills`  | Skills, separated by commas. The first 24 are shown and the rest are counted as `+N`. The genre is chosen from the name; write `NAME:GENRE` to choose it yourself | `TypeScript,React,Python,Docker` |
| `name`    | Name in the messages (7 characters)                                                                                                                               | Name of the character            |
| `char`    | Character: `hero` `mage` `warrior` `ninja` `fighter`                                                                                                              | `hero`                           |
| `lang`    | Fixed wording: `ja` or `en`                                                                                                                                       | `ja`                             |

#### `/api/talk`

| Parameter | Description                                          | Default                |
| --------- | ---------------------------------------------------- | ---------------------- |
| `text`    | Up to 3 lines of 28 characters, separated by commas  | `Awaiting your reply.` |
| `name`    | Name in the messages (10 characters)                 | Name of the character  |
| `char`    | Character: `hero` `mage` `warrior` `ninja` `fighter` | `hero`                 |
| `lang`    | Fixed wording: `ja` or `en`                          | `ja`                   |

#### `/api/link`

| Parameter | Description                     | Default             |
| --------- | ------------------------------- | ------------------- |
| `icon`    | One of the icons in the gallery | `web`               |
| `text`    | Label (8 characters)            | Name of the service |
| `lang`    | Fixed wording: `ja` or `en`     | `ja`                |

#### `/api/chest`

| Parameter | Description                                          | Default |
| --------- | ---------------------------------------------------- | ------- |
| `char`    | Character: `hero` `mage` `warrior` `ninja` `fighter` | `hero`  |
| `lang`    | Fixed wording: `ja` or `en`                          | `ja`    |

#### `/api/command`

| Parameter | Description                            | Default |
| --------- | -------------------------------------- | ------- |
| `text`    | Command (12 characters)                | `TALK`  |
| `hint`    | Gray note on the right (15 characters) | None    |
| `lang`    | Fixed wording: `ja` or `en`            | `ja`    |

#### `/api/save`

| Parameter | Description                  | Default           |
| --------- | ---------------------------- | ----------------- |
| `no`      | Slot number, up to 9         | `1`               |
| `name`    | Project name (20 characters) | `PROJECT-A`       |
| `lv`      | Level, up to 99              | `1`               |
| `text`    | Description (20 characters)  | `The first quest` |
| `clear`   | `true` shows CLEAR           | Off               |
| `lang`    | Fixed wording: `ja` or `en`  | `ja`              |

#### `/api/boss`

| Parameter | Description                                          | Default               |
| --------- | ---------------------------------------------------- | --------------------- |
| `hp`      | Remaining HP. `0` defeats the boss                   | `412`                 |
| `maxHp`   | Maximum HP, up to 9999                               | `999`                 |
| `damage`  | Damage of the attack, up to 9999                     | `128`                 |
| `boss`    | Boss name (15 characters)                            | `DEADLINE DRAGON`     |
| `name`    | Name in the messages (10 characters)                 | Name of the character |
| `char`    | Character: `hero` `mage` `warrior` `ninja` `fighter` | `hero`                |
| `lang`    | Fixed wording: `ja` or `en`                          | `ja`                  |

#### `/api/ending`

| Parameter | Description                                          | Default                  |
| --------- | ---------------------------------------------------- | ------------------------ |
| `credits` | Up to 12 `ROLE:NAME` pairs, separated by commas      | Sample credits           |
| `message` | Closing words (28 characters)                        | `THANK YOU FOR PLAYING!` |
| `char`    | Character: `hero` `mage` `warrior` `ninja` `fighter` | `hero`                   |

Genres for `skills`: `language` `frontend` `backend` `database` `cloud` `tool` `design` `ai` `app`. Unknown skills become `tool`.

## Run your own server

The URLs above use the shared server. To control uptime and updates yourself, deploy a copy to [Vercel](https://vercel.com).

1. Fork this repository.
2. In Vercel, choose **Add New > Project**, import the fork, and deploy. No environment variables are needed.
3. Open `https://YOUR-PROJECT.vercel.app/api/title` to check it.
4. In your profile README, replace `famicom-profile-readmes.vercel.app` with your domain.

After that, every push to `main` is deployed to production, and other branches get a preview URL. To receive new designs, use **Sync fork** on GitHub; Vercel then deploys the update.

## Development

```bash
git clone https://github.com/YOUR_USERNAME/famicom-profile-readmes.git
cd famicom-profile-readmes
npm ci
npm run build   # type-check
```

To look at a screen without a server, write it to a file and open it in a browser:

```bash
npx ts-node -e "import { generateChestSvg } from './src/lib/quest/scenes'; console.log(generateChestSvg({ char: 'mage', lang: 'en' }))" > chest.svg
```

| Path                                                    | Contents                                          |
| ------------------------------------------------------- | ------------------------------------------------- |
| `api/`                                                  | Endpoints. `[scene].ts` serves all quest screens  |
| `src/lib/quest/`                                        | Quest screens, characters, wording and pixel font |
| `src/lib/generateSvg.ts`, `src/lib/generateMarioSvg.ts` | Typing and skill icon animations                  |
| `public/index.html`                                     | Generator page                                    |
| `examples/quest-profile/`                               | Finished profiles in Japanese and English         |

## License

MIT License

## References

- [github-readme-stats](https://github.com/anuraghazra/github-readme-stats)
- [readme-typing-svg](https://github.com/DenverCoder1/readme-typing-svg)
