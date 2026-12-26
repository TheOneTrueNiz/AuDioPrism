# AuDioPrism privacy policy

Last updated: 2026-12-22. Applies to AuDioPrism 2.2.9 and later.

**AuDioPrism does not collect, send, sell or share any data.** It has no server. The only thing it can load from the internet is the song's cover picture (see below). Everything else happens inside your browser.

## What it touches, and what happens to it

**The sound of your music tab.** When you start AuDioPrism on a YouTube Music, Spotify Web or Apple Music Web tab, your browser hands the extension that tab's audio. The extension processes it (spatial motion, EQ, compression, optional tones and noise) and plays the result on your speakers or headphones. The audio is not recorded, not saved and not sent anywhere. Processing stops when you press Stop engine, close the tab, or leave the four music sites in it. (Up to 2.2.10 only Stop engine ended it for certain: another site opened in the same tab was processed too, and tones or noise could keep playing after you closed the tab. 2.2.11 fixes both.)

**What is playing.** The mixer shows the current track's title, artist, cover picture, position and whether it is playing, and its play, pause, next, previous and seek controls operate the page's own player. To do this it reads those items from the player page you have open. It reads them a few times a second while the music page is open, also when the mixer is closed. They are held in the page's memory, never saved, and gone when you close the page. The mixer loads the cover picture from the address the page gives, normally the player's own picture server, even while the mixer is closed. The mixer also shows the song's loudness and tempo, and the popup shows your browser's engine version; none of that is saved or sent.

**Your mixer settings.** Knob and slider positions, on/off switches, menu choices, Beat-sync, the chosen preset and the position of the launcher button are saved in the extension's local storage in your browser, so the mixer opens the way you left it. They stay on your computer, are not synced to any account, and are deleted when you remove the extension. The Share button copies your mixer settings (not the launcher position) to your clipboard when you press it.

## What it does not do

- No account, sign-in or personal profile.
- No analytics, tracking, advertising or cookies.
- No recording of audio, and no access to your microphone.
- No reading of pages other than music.youtube.com, open.spotify.com, play.spotify.com and music.apple.com. When you open the popup and press Open mixer, it checks the current tab's address to see that it is one of them. (Up to 2.2.10 that check was loose: on a page whose address only mentioned one of those names, pressing Open mixer put the mixer there too, where it read that page's title and picture and processed its sound. 2.2.11 fixes it.)
- No code loaded from the internet: everything the extension runs is in the package you installed.

## Permissions, in one line each

- `tabCapture`: receive the audio of the music tab you start it on, so it can be processed.
- `offscreen`: keep the audio engine running while the mixer panel is closed.
- `scripting` and site access to the four music sites: put the mixer panel on those pages.
- `activeTab`: when you click the toolbar button, gives access to that one tab, to check it is a music site, open the mixer and start the audio. (2.2.9 also asked for `tabs`; since 2.2.10 it does not.)
- `storage`: remember your mixer settings on your computer and, until the browser closes, the number of the tab the engine is on.

## Health

AuDioPrism is an audio tool. The optional binaural and isochronic tones are sound effects, not a treatment, and the extension makes no medical claim. If a setting is uncomfortable, turn it off.

## Changes and contact

If a later version changes any of this, this page changes first. Questions and reports: https://github.com/TheOneTrueNiz/AuDioPrism/issues

AuDioPrism is free software under the GNU GPL v3.0. The full source is at https://github.com/TheOneTrueNiz/AuDioPrism
