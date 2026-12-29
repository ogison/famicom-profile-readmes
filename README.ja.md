# Famicom Profile READMEs

[English](README.md) | 日本語

GitHubのプロフィールを、8ビットRPG風の画面にできます。ファミコン風に動くSVGを返すAPIで、READMEには普通の画像として貼るだけです。JavaScriptは使いません。貼り付けるコードは、[生成ページ](https://famicom-profile-readmes.vercel.app/)のフォームで作れます。

<p align="center">
  <picture><img src="https://famicom-profile-readmes.vercel.app/api/title?char=hero&amp;name=YOUR+NAME&amp;title=QUEST" width="768" alt="YOUR NAME QUEST" /></picture>
</p>

- [デザイン一覧](#デザイン一覧)
- [プロフィールに設置する](#プロフィールに設置する)
- [更新しながら使う](#更新しながら使う)
- [パラメータ](#パラメータ)
- [自分のサーバーで動かす](#自分のサーバーで動かす)
- [開発](#開発)

## デザイン一覧

### クエスト画面

<table>
  <tr>
    <td align="center" valign="top"><b>タイトル画面</b><br /><code>/api/title</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/title?char=hero&amp;name=YOUR+NAME&amp;title=QUEST" width="400" alt="タイトル画面" /></picture><br />一番上に置くオープニング</td>
    <td align="center" valign="top"><b>エンディング</b><br /><code>/api/ending</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/ending?char=hero" width="400" alt="エンディング" /></picture><br />スタッフロールと CONTINUE?</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>つよさ</b><br /><code>/api/status</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?char=hero&amp;name=YOUR+NAME" width="400" alt="つよさ" /></picture><br />レベル・HP・装備している技術</td>
    <td align="center" valign="top"><b>わざ</b><br /><code>/api/skills</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/skills?char=hero&amp;skills=TypeScript,React,Node,PostgreSQL,Docker,Git,Figma,TensorFlow,Swift" width="400" alt="わざ" /></picture><br />スキルのジャンルごとに違う技で攻撃</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>はなす</b><br /><code>/api/talk</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/talk?char=hero" width="400" alt="はなす" /></picture><br />鳥が手紙を届けてくれる</td>
    <td align="center" valign="top"><b>たからばこ</b><br /><code>/api/chest</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/chest?char=hero" width="400" alt="たからばこ" /></picture><br />隠しコマンドのごほうび。中身は空</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>ボス戦</b><br /><code>/api/boss</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/boss?char=hero&amp;hp=412&amp;maxHp=999&amp;damage=128" width="400" alt="ボス戦" /></picture><br />目標をボスのHPで見せる</td>
    <td align="center" valign="top"><b>メッセージ</b><br /><code>/api/message</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/message?text=%E3%82%84%E3%81%82+%E3%82%88%E3%81%8F%E3%81%8D%E3%81%9F%E3%81%AD%E3%80%82,%E3%81%93%E3%81%93%E3%81%AF+%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%8B%E3%82%A2%E3%81%AE+%E3%82%80%E3%82%89%E3%81%A0%E3%82%88%E3%80%82" width="400" alt="メッセージ" /></picture><br />1文字ずつ出る文章。4行まで</td>
  </tr>
  <tr>
    <td align="center" valign="top"><b>コマンド</b><br /><code>/api/command</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/command?text=%E3%81%97%E3%82%89%E3%81%B9%E3%82%8B&amp;hint=%3F%3F%3F" width="400" alt="コマンド" /></picture><br />クリックで開くメニュー</td>
    <td align="center" valign="top"><b>ぼうけんのしょ</b><br /><code>/api/save</code><br /><picture><img src="https://famicom-profile-readmes.vercel.app/api/save?no=1&amp;name=project-a&amp;lv=30&amp;text=API%E3%82%92+%E3%81%BE%E3%82%82%E3%82%8B+%E3%81%9F%E3%81%9F%E3%81%8B%E3%81%84&amp;clear=true" width="400" alt="ぼうけんのしょ" /></picture><br />リポジトリごとに1つ。リンクを付ける</td>
  </tr>
</table>

### プロフィールの例

<p align="center">
  <a href="https://github.com/ogison"><img src="https://famicom-profile-readmes.vercel.app/api/title?char=hero&amp;name=OGISON&amp;title=QUEST" width="400" alt="ogisonのプロフィール" /></a>
</p>

[github.com/ogison](https://github.com/ogison) は、これらの画面を組み合わせた実際のプロフィールです。コピーして使える完成例は、[日本語版](examples/quest-profile/README.md)と[英語版](examples/quest-profile/README.en.md)にあります。

### キャラクター

キャラクターが出る画面に `char` を付けると変わります。

<table>
  <tr>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?char=hero&amp;name=%E3%82%86%E3%81%86%E3%81%97%E3%82%83" width="260" alt="ゆうしゃ" /></picture><br /><code>char=hero</code></td>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?char=mage&amp;name=%E3%81%BE%E3%81%BB%E3%81%86%E3%81%A4%E3%81%8B%E3%81%84" width="260" alt="まほうつかい" /></picture><br /><code>char=mage</code></td>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?char=warrior&amp;name=%E3%81%9B%E3%82%93%E3%81%97" width="260" alt="せんし" /></picture><br /><code>char=warrior</code></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?char=ninja&amp;name=%E3%81%AB%E3%82%93%E3%81%98%E3%82%83" width="260" alt="にんじゃ" /></picture><br /><code>char=ninja</code></td>
    <td align="center" valign="top" width="33%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/status?char=fighter&amp;name=%E3%81%8B%E3%81%8F%E3%81%A8%E3%81%86%E3%81%8B" width="260" alt="かくとうか" /></picture><br /><code>char=fighter</code></td>
  </tr>
</table>

### 連絡先ボタン

GitHubでは画像1枚にリンクを1つしか付けられないため、連絡先ごとに `/api/link` のボタンを置きます。

<table>
  <tr>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=x" width="120" alt="x" /></picture><br /><code>icon=x</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=mail" width="120" alt="mail" /></picture><br /><code>icon=mail</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=github" width="120" alt="github" /></picture><br /><code>icon=github</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=web" width="120" alt="web" /></picture><br /><code>icon=web</code></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=linkedin" width="120" alt="linkedin" /></picture><br /><code>icon=linkedin</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=discord" width="120" alt="discord" /></picture><br /><code>icon=discord</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=youtube" width="120" alt="youtube" /></picture><br /><code>icon=youtube</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=instagram" width="120" alt="instagram" /></picture><br /><code>icon=instagram</code></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=bluesky" width="120" alt="bluesky" /></picture><br /><code>icon=bluesky</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=zenn" width="120" alt="zenn" /></picture><br /><code>icon=zenn</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=qiita" width="120" alt="qiita" /></picture><br /><code>icon=qiita</code></td>
    <td align="center" valign="top" width="25%"><picture><img src="https://famicom-profile-readmes.vercel.app/api/link?icon=note" width="120" alt="note" /></picture><br /><code>icon=note</code></td>
  </tr>
</table>

## プロフィールに設置する

1. GitHubのユーザー名と同じ名前の**公開**リポジトリを作り、`README.md` を置きます。このファイルがプロフィールページに表示されます。
2. [examples/quest-profile/README.md](examples/quest-profile/README.md) の中身を貼り付けます。
3. 見本の値を自分のものに置き換えます。

   | 探す文字                              | 置き換える内容                          |
   | ------------------------------------- | --------------------------------------- |
   | `YOUR+NAME`、`YOUR NAME`              | 画像の中と `alt` に出る名前             |
   | `YOUR_NAME`                           | GitHubとXのリンクに入るユーザー名       |
   | `you@example.com`                     | メールアドレス。不要ならボタンごと削除  |
   | `char=hero`                           | `char=ninja` など、使いたいキャラクター |
   | `project-a`、`project-b`、`project-c` | 自分のリポジトリ                        |
   | `skills=...`、`weapon=...`、`job=...` | 自分のスキル、そうび、職業              |

4. いらない画面を削除して、コミットします。

**日本語だけにする場合**は、`LANGUAGE` と書かれたコマンドの行を削除します。**英語版も置く場合**は、[英語の完成例](examples/quest-profile/README.en.md)も `README.en.md` という名前で同じ場所に置きます。互いへのリンクは設定済みです。

### URLの書き方

[生成ページ](https://famicom-profile-readmes.vercel.app/)を使うと、URLとREADME用のコードを自動で作れます。手で書いたり直したりするときは、次の表のとおりに書きます。

| 書きたいもの                                     | 書き方                       |
| ------------------------------------------------ | ---------------------------- |
| 空白                                             | `+`                          |
| `<img src="...">` の中で、パラメータを区切る `&` | `&amp;`                      |
| C++ や C# のように、文字として使う `+` `#` `&`   | `%2B` `%23` `%26`            |
| 日本語                                           | 下のコマンドで変換した文字列 |

```bash
node -p "encodeURIComponent('はなす')"
```

半角カンマは改行や項目の区切りになります。文章の中でカンマを使うときは全角の `，` で書くと、半角のカンマとして表示されます。ハングルと簡体字の多くには対応しておらず、`?` と表示されます。

### 画像を押したときの動き

GitHubは画像に、その画像ファイルへのリンクを自動で付けます。そのため、押すと別タブが開きます。これを防ぐには、画像を `<picture>` で囲みます。連絡先ボタンのように自分でリンクを付けた画像には必要ありません。

押すと開くメニューは、`<summary>` の中に `command` の画像を入れて作ります。

```markdown
<details>
<summary><picture><img src="https://famicom-profile-readmes.vercel.app/api/command?text=%E3%81%AF%E3%81%AA%E3%81%99" width="90%" alt="はなす" /></picture></summary>

<picture><img src="https://famicom-profile-readmes.vercel.app/api/talk?char=hero" width="768" alt="れんらくさき" /></picture>

</details>
```

## 更新しながら使う

画面の内容は、すべて画像のURLに書かれています。READMEのURLを書き換えてコミットすれば、プロフィールが更新されます。

| こんなとき             | 変えるところ                                               |
| ---------------------- | ---------------------------------------------------------- |
| 新しい技術を覚えた     | `skills` に追加し、`status` の `lv` と `exp` を上げる      |
| 目標に近づいた         | `boss` の `hp` を減らし、`damage` に今回進んだ分を入れる   |
| 目標を達成した         | `hp=0` にする。次の目標は `boss` と `maxHp` を変えて始める |
| プロジェクトを始めた   | リポジトリへのリンクを付けた `save` を追加する             |
| プロジェクトが完成した | その `save` に `clear=true` を付ける                       |
| 連絡先が変わった       | `link` のボタンとリンク先を直す                            |
| 見た目を変えたい       | `char=...` をすべて置き換える                              |

たとえば目標が100コミットで30終わっているなら、`maxHp=100&hp=70&damage=30` とします。

### うまく表示されないとき

| 症状                                   | 対処                                                                                                                          |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 画像が表示されない                     | 画像のURLをブラウザで直接開く。404なら、エンドポイント名の間違いか未デプロイ                                                  |
| 値が反映されない                       | `maxHp` のような大文字も含めてつづりを確認する。区切りが `&amp;` になっているかも見る                                         |
| 文字が途中で切れる                     | [パラメータ](#パラメータ)にある文字数を超えている                                                                             |
| 画像を押すと別タブが開く               | 画像を `<picture>` で囲む（[画像を押したときの動き](#画像を押したときの動き)）                                                |
| サーバー側のデザイン変更が反映されない | 画像は1時間キャッシュされる。それでも古いままなら、その画像の `camo.githubusercontent.com` のURLに `curl -X PURGE` を実行する |

## パラメータ

すべて省略できます。書かれた文字数を超えた分は表示されません。

#### `/api/title`

| パラメータ | 内容                                                    | 初期値      |
| ---------- | ------------------------------------------------------- | ----------- |
| `name`     | 名前（28文字）                                          | `YOUR NAME` |
| `title`    | 大きなタイトル（28文字）                                | `QUEST`     |
| `char`     | キャラクター: `hero` `mage` `warrior` `ninja` `fighter` | `hero`      |

#### `/api/message`

| パラメータ | 内容                             | 初期値   |
| ---------- | -------------------------------- | -------- |
| `text`     | カンマ区切りで4行まで、1行28文字 | あいさつ |
| `lang`     | 決まり文句の言語: `ja` か `en`   | `ja`     |

#### `/api/status`

| パラメータ                       | 内容                                                    | 初期値                               |
| -------------------------------- | ------------------------------------------------------- | ------------------------------------ |
| `name`                           | 名前（12文字）                                          | `YOUR NAME`                          |
| `job`                            | 職業（17文字）                                          | `ENGINEER`                           |
| `lv`                             | レベル。99まで                                          | `28`                                 |
| `hp` `maxHp`                     | HPと最大HP。999まで                                     | `80` `100`                           |
| `mp` `maxMp`                     | MPと最大MP。999まで                                     | `40` `100`                           |
| `exp` `gold`                     | 経験値とお金                                            | `1024` `256`                         |
| `weapon` `armor` `shield` `item` | そうび（21文字）                                        | `TYPESCRIPT` `REACT` `JEST` `DOCKER` |
| `char`                           | キャラクター: `hero` `mage` `warrior` `ninja` `fighter` | `hero`                               |
| `lang`                           | 決まり文句の言語: `ja` か `en`                          | `ja`                                 |

#### `/api/skills`

| パラメータ | 内容                                                                                                                               | 初期値                           |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `skills`   | カンマ区切りのスキル。24個まで表示し、残りは `+N` と件数で出る。ジャンルは名前から自動で決まり、`名前:ジャンル` と書くと指定できる | `TypeScript,React,Python,Docker` |
| `name`     | メッセージに出る名前（7文字）                                                                                                      | キャラクターの名前               |
| `char`     | キャラクター: `hero` `mage` `warrior` `ninja` `fighter`                                                                            | `hero`                           |
| `lang`     | 決まり文句の言語: `ja` か `en`                                                                                                     | `ja`                             |

#### `/api/talk`

| パラメータ | 内容                                                    | 初期値                           |
| ---------- | ------------------------------------------------------- | -------------------------------- |
| `text`     | カンマ区切りで3行まで、1行28文字                        | `いつでも へんじを まっている。` |
| `name`     | メッセージに出る名前（10文字）                          | キャラクターの名前               |
| `char`     | キャラクター: `hero` `mage` `warrior` `ninja` `fighter` | `hero`                           |
| `lang`     | 決まり文句の言語: `ja` か `en`                          | `ja`                             |

#### `/api/link`

| パラメータ | 内容                           | 初期値     |
| ---------- | ------------------------------ | ---------- |
| `icon`     | デザイン一覧にあるアイコン名   | `web`      |
| `text`     | ラベル（8文字）                | サービス名 |
| `lang`     | 決まり文句の言語: `ja` か `en` | `ja`       |

#### `/api/chest`

| パラメータ | 内容                                                    | 初期値 |
| ---------- | ------------------------------------------------------- | ------ |
| `char`     | キャラクター: `hero` `mage` `warrior` `ninja` `fighter` | `hero` |
| `lang`     | 決まり文句の言語: `ja` か `en`                          | `ja`   |

#### `/api/command`

| パラメータ | 内容                           | 初期値   |
| ---------- | ------------------------------ | -------- |
| `text`     | コマンド（12文字）             | `はなす` |
| `hint`     | 右側の灰色の補足（15文字）     | なし     |
| `lang`     | 決まり文句の言語: `ja` か `en` | `ja`     |

#### `/api/save`

| パラメータ | 内容                           | 初期値                |
| ---------- | ------------------------------ | --------------------- |
| `no`       | 番号。9まで                    | `1`                   |
| `name`     | プロジェクト名（20文字）       | `PROJECT-A`           |
| `lv`       | レベル。99まで                 | `1`                   |
| `text`     | 説明（20文字）                 | `さいしょの ぼうけん` |
| `clear`    | `true` で CLEAR を表示         | なし                  |
| `lang`     | 決まり文句の言語: `ja` か `en` | `ja`                  |

#### `/api/boss`

| パラメータ | 内容                                                    | 初期値             |
| ---------- | ------------------------------------------------------- | ------------------ |
| `hp`       | 残りHP。`0` でたおした表示になる                        | `412`              |
| `maxHp`    | 最大HP。9999まで                                        | `999`              |
| `damage`   | 攻撃のダメージ。9999まで                                | `128`              |
| `boss`     | ボスの名前（15文字）                                    | `しめきりドラゴン` |
| `name`     | メッセージに出る名前（10文字）                          | キャラクターの名前 |
| `char`     | キャラクター: `hero` `mage` `warrior` `ninja` `fighter` | `hero`             |
| `lang`     | 決まり文句の言語: `ja` か `en`                          | `ja`               |

#### `/api/ending`

| パラメータ | 内容                                                    | 初期値                   |
| ---------- | ------------------------------------------------------- | ------------------------ |
| `credits`  | `役割:名前` をカンマ区切りで12組まで                    | 見本のクレジット         |
| `message`  | 最後のことば（28文字）                                  | `THANK YOU FOR PLAYING!` |
| `char`     | キャラクター: `hero` `mage` `warrior` `ninja` `fighter` | `hero`                   |

`skills` のジャンル: `language` `frontend` `backend` `database` `cloud` `tool` `design` `ai` `app`。知らないスキル名は `tool` になります。

## 自分のサーバーで動かす

ここまでのURLは共用サーバーのものです。稼働や更新を自分で管理したい場合は、[Vercel](https://vercel.com) にコピーをデプロイします。

1. このリポジトリをForkします。
2. Vercelで **Add New > Project** を選び、Forkしたリポジトリを取り込んでデプロイします。環境変数は不要です。
3. `https://YOUR-PROJECT.vercel.app/api/title` を開いて確認します。
4. プロフィールのREADMEにある `famicom-profile-readmes.vercel.app` を、自分のドメインに置き換えます。

以後は `main` にpushするたびに本番へデプロイされ、ほかのブランチにはプレビュー用のURLが作られます。新しいデザインを取り込むには、GitHubで **Sync fork** を押します。その更新もVercelが自動でデプロイします。

## 開発

```bash
git clone https://github.com/YOUR_USERNAME/famicom-profile-readmes.git
cd famicom-profile-readmes
npm ci
npm run build   # 型チェック
```

サーバーなしで画面を見るには、ファイルに書き出してブラウザで開きます。

```bash
npx ts-node -e "import { generateChestSvg } from './src/lib/quest/scenes'; console.log(generateChestSvg({ char: 'mage' }))" > chest.svg
```

| 場所                                                    | 内容                                                       |
| ------------------------------------------------------- | ---------------------------------------------------------- |
| `api/`                                                  | エンドポイント。クエスト画面は `[scene].ts` にまとめている |
| `src/lib/quest/`                                        | クエスト画面、キャラクター、文言、ドット文字               |
| `src/lib/generateSvg.ts`、`src/lib/generateMarioSvg.ts` | タイピングとスキルアイコンのアニメーション                 |
| `public/index.html`                                     | 生成ページ                                                 |
| `examples/quest-profile/`                               | 日本語版と英語版の完成例                                   |

## ライセンス

MIT License

## 参考

- [github-readme-stats](https://github.com/anuraghazra/github-readme-stats)
- [readme-typing-svg](https://github.com/DenverCoder1/readme-typing-svg)
