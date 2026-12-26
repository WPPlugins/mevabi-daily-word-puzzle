=== Mevabi – Daily Word Puzzle ===
Contributors: mevabien22
Tags: word puzzle, wordle game, daily puzzle, word guessing, educational game
Requires at least: 6.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.1.1
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Create customizable word guessing games and daily puzzles in WordPress using your own words, shortcodes, or Gutenberg blocks.

== Description ==

**Mevabi – Daily Word Puzzle** lets you create interactive **word puzzle games**, **word guessing games**, and customizable letter-based challenges directly in WordPress.

Create your own puzzles using the words you choose and embed them anywhere on your website. The game is inspired by the popular daily word puzzle format, where players try to discover a hidden word using a limited number of attempts.

Use it for **daily word games, vocabulary activities, educational games, classroom activities, language learning, entertainment websites, blogs, and interactive WordPress content**.

You control the word used in each puzzle, making the plugin suitable for creating your own custom word challenges instead of relying on a predefined word list.

### Create your own word puzzles

Choose a word and turn it into an interactive guessing game. Players enter letters and receive visual feedback after each attempt:

* 🟩 **Correct** — the letter is in the correct position.
* 🟨 **Present** — the letter is in the word but in the wrong position.
* ⬛ **Absent** — the letter is not in the word.

The simple gameplay makes the plugin suitable for both casual visitors and educational activities.

### Multiple difficulty levels

Create puzzles with different words and difficulty levels by choosing the words you want players to discover.

Use easier words for beginners and more challenging vocabulary for advanced players. You can create separate puzzles for different groups, topics, lessons, or audiences.

### Custom Word Games for WordPress

The plugin gives you complete control over the hidden word instead of forcing you to use a predefined puzzle database.

This makes it useful for:

* Daily word puzzles
* Word guessing games
* Vocabulary games
* Educational word games
* Classroom activities
* Language learning exercises
* English vocabulary practice
* Spelling activities
* Interactive quizzes
* Brain games
* Word challenges
* Website engagement
* Daily challenges
* Custom Wordle-style games

### Shortcode

Create a puzzle using the shortcode:

`[mevabiwd 1="HOUSE" correct="#6aaa64" present="#c9b458" absent="#787c7e"]`

The `1` attribute defines the hidden word, while `correct`, `present`, and `absent` let you customize the colors used for the game tiles.

### Gutenberg block

Add the **Mevabi Daily Word Puzzle** block directly from the WordPress block editor.

Configure the puzzle and colors from the block settings without writing a shortcode manually.

### Shortcode Generator

The plugin includes an administration tool at:

**Daily Word Puzzle → Shortcode Generator**

Choose your hidden word, customize the tile colors, and copy the generated shortcode ready to use on your website.

### Features

* Create custom word guessing games with your own words.
* Build daily word puzzle and daily challenge content.
* Use multiple independent puzzles on the same page.
* Gutenberg block support.
* Shortcode support.
* Shortcode Generator in the WordPress admin.
* Up to 5-letter words.
* Up to 6 attempts per puzzle.
* Custom colors for correct, present, and absent letters.
* Physical keyboard support.
* On-screen keyboard for touch devices.
* Responsive design for desktop, tablet, and mobile.
* Keyboard navigation.
* ARIA live regions for accessibility.
* Dark mode support through `prefers-color-scheme`.
* Vanilla JavaScript with no jQuery dependency.
* Internationalisation-ready with a `.pot` translation file included.

### Go Pro

Need more power? **[Mevabi Daily Word Puzzle Pro](https://mevabilabs.com/mevabi-daily-word-puzzle/)** adds:

* Words up to 15 letters.
* Multiple words and levels.
* Countdown timer.
* Custom lives system.
* Start and end screens.
* Extended shortcode generator.
* Extended Gutenberg block.
* Lifetime updates.
* Unlimited websites.

[Get the Pro version](https://mevabilabs.com/mevabi-daily-word-puzzle/). You can also compare Free and Pro from **Daily Word Puzzle → DWP Pro** in your WordPress admin.

### Educational Word Games

Because the hidden word is completely customizable, the plugin can be used to create interactive learning activities.

Teachers can create puzzles using:

* Vocabulary from a lesson
* Subject-specific terminology
* Foreign-language words
* Key concepts
* Names and places
* Spelling exercises
* Revision activities

For example, a teacher could create a physics vocabulary puzzle using words related to waves, motion, energy, or forces.

### Word Puzzle for Your Website

Use the plugin to add an interactive word game to posts, pages, widgets, landing pages, educational websites, blogs, or other WordPress content.

Each shortcode or Gutenberg block can contain its own independent puzzle, allowing you to create several different word games throughout your website.

== Installation ==

1. Upload the plugin folder to `/wp-content/plugins/` or install it through **Plugins → Add New**.
2. Activate the plugin.
3. Go to **Daily Word Puzzle → Shortcode Generator**.
4. Enter the word you want players to guess.
5. Customize the puzzle colors if desired.
6. Copy the generated shortcode.
7. Paste the shortcode into a post, page, widget, or shortcode-enabled area.

You can also add the **Mevabi Daily Word Puzzle** block directly from the Gutenberg editor.

== Frequently Asked Questions ==

= What is a word guessing game? =

A word guessing game challenges players to discover a hidden word by entering letters. The plugin provides visual feedback showing which letters are correct, present in another position, or absent from the word.

= Can I create my own Wordle-style game? =

Yes. You can create your own custom word guessing puzzle by choosing the hidden word. The plugin provides a similar letter-guessing gameplay format without requiring a predefined word list.

= Can I choose the word used in the puzzle? =

Yes. The hidden word is defined by you when creating the shortcode or configuring the Gutenberg block.

= How long can the word be? =

The maximum word length is **5 letters** in the free version. The [Pro version](https://mevabilabs.com/mevabi-daily-word-puzzle/) supports words up to 15 letters.

= How many guesses does the player get? =

Players have **6 attempts** to discover the hidden word.

= Can I create different puzzles for different pages? =

Yes. Every shortcode and Gutenberg block instance is independent, so you can create different puzzles with different words.

= Can I put multiple puzzles on the same page? =

Yes. Multiple independent word puzzles can be displayed on the same page.

= Can I change the puzzle colors? =

Yes. You can customize the colors for correct letters, letters in the wrong position, and letters that are not present.

= Does the plugin work on mobile devices? =

Yes. The puzzle supports touch devices and includes an on-screen keyboard for mobile users.

= Does it support physical keyboards? =

Yes. Visitors can play using a physical keyboard on desktop and laptop computers.

= Does the plugin support accented characters? =

Yes. Letters from the extended Latin range (À–ÿ) are supported.

= Is the hidden word secure? =

The hidden word is included in the page markup as a `data-word` attribute. Therefore, a technically advanced user can inspect the page source and discover the answer. The plugin is designed for **educational and entertainment purposes**, not for secure examination or assessment systems.

= Can I use the plugin for educational activities? =

Yes. You can create custom vocabulary games, spelling activities, language-learning exercises, revision games, and subject-specific word puzzles using your own words.

== Screenshots ==

1. Front-end custom word guessing game.
2. Daily Word Puzzle with default tile colors.
3. Admin Shortcode Generator with customizable color pickers.
4. Gutenberg block with puzzle settings and editor preview.
5. Multiple independent word puzzles displayed on the same page.

== Changelog ==

= 1.1.1 =
* Shortened the plugin's short description to comply with the WordPress.org 150-character limit.

= 1.1.0 =
* New: "DWP Pro" admin submenu with a Free vs Pro comparison table and a link to get the Pro version.
* New: "Mevabi Family Plugins" admin submenu listing other plugins by Mevabi.
* New: "Shortcode Generator" submenu entry under Daily Word Puzzle.
* Admin styles are now also loaded on the new pages.

= 1.0.1 =
* Compatibility tested with WordPress 7.1.
* Minor compatibility and maintenance updates.

= 1.0.0 =
* Initial release.

== Upgrade Notice ==

= 1.1.1 =
Shortens the plugin's short description. No functional changes.

= 1.1.0 =
Adds the DWP Pro and Mevabi Family Plugins admin pages. No changes to existing puzzles or shortcodes.

= 1.0.1 =
Compatibility update for WordPress 7.1 and minor maintenance improvements.