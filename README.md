# Personal website: Yun-Ke Liou

A simple one-page academic profile. Plain HTML, CSS and JavaScript; no build step, no libraries.
Fonts come from Google Fonts when online and fall back to system fonts.

The one scroll effect is the background: three spotlights (yellow, red, blue) sit behind the whole page
and turn around the centre of the screen as you scroll.

## View it

The page works from disk: copy this folder to a laptop and open `index.html`. From the cluster:

```bash
cd /users/yliou/personal-website
python -m http.server 8000        # then forward port 8000 and open http://localhost:8000
```

To publish, upload the folder as it is to any static host (GitHub Pages, for example).

## Files

| File | What |
|---|---|
| `index.html` | all text: hero, about, research interests, publications, footer |
| `css/style.css` | layout, colours for light and dark, the spotlights |
| `js/main.js` | colour-mode button and the rotation of the spotlights |
| `img/portrait.jpg` | the picture on the first screen (wide windows only) |

## Light and dark mode

The button at the top right cycles **Auto → Light → Dark**. Auto is the default and follows the system
setting, also when the system changes while the page is open. A choice of Light or Dark is remembered in the
browser (`localStorage`, key `mode`); going back to Auto clears it.

## Editing

- Text: edit `index.html`. A new publication: copy one `<li class="pub">` block.
- Colours: the variables at the top of `css/style.css`, once under `:root` (light) and once under
  `html[data-mode="dark"]`. `--y`, `--r`, `--b` are the spotlight colours and `--light` is their strength.
- Picture: replace `img/portrait.jpg` (a file about 1400 px tall or more stays sharp). Its width, the fades of its
  edges (`mask-image`) and which part is shown (`object-position`) are in the `.portrait` rules of `css/style.css`.
- Spotlight size and position: the `.lights-ring` rules in `css/style.css`.
- Rotation speed: `DEG_PER_PX` in `js/main.js` (0.09 is one full turn every 4000 px of scrolling).
  With "reduce motion" set in the system the spotlights stay still.

## Checking without a mouse

`index.html?shot=<pixels>` opens the page scrolled to that position; `&mode=light` or `&mode=dark` forces a mode.

```bash
firefox --headless --window-size 1440,900 --screenshot out.png "file://$PWD/index.html?shot=900&mode=dark"
```
