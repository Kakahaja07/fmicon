# fmicon in WordPress

There is no WordPress plugin to install. Every fmicon icon is a plain SVG file, so you can link the ones you need from a CDN or copy them into your theme and print them inline in a template, a shortcode or a block.

This guide uses the [`fmicon-svg`](https://www.npmjs.com/package/fmicon-svg) package, which has every icon as an SVG file in each style. The artwork on [fmicon.dev](https://fmicon.dev/icons) is the same.

| | [From the CDN](#from-the-cdn) | [Local files in your theme](#local-files-in-your-theme) |
|---|---|---|
| Setup | None | Copy the icons you use |
| Colour | Fixed: the icon is black | Follows the text colour, so you can style it with CSS |
| Requests | One per icon, then cached by the browser | None: the icon is part of the page |
| Depends on | jsDelivr being reachable | Nothing outside your site |
| Good for | Prototypes, and the `glass`, `glass-light` and `color` styles, which have their own colours | Most themes |

## From the CDN

Link the file with an `<img>` tag. This works in any theme template, in a Custom HTML block and in the block editor's media area:

```php
<img src="https://cdn.jsdelivr.net/npm/fmicon-svg@1.4.1/icons/linear/home.svg" width="24" height="24" alt="Home">
```

- The address is `icons/<style>/<slug>.svg`. Find both on the icon's page: `fmicon.dev/icons/linear/arrow-circle-right` is `icons/linear/arrow-circle-right.svg`.
- Keep the version (`@1.4.1`) in the address. Browsers can then cache the file for a year, and a new release can't change your icons.
- Use `alt=""` when text next to the icon already names it, and a short `alt` when the icon stands alone.
- An image can't see your theme's CSS, so `currentColor` turns black and `color` has no effect. To colour an icon or let it follow the text colour, use a local file.

## Local files in your theme

### 1. Copy the icons

Install the files in any project, then copy the icons you use into your theme:

```bash
npm install --save-dev fmicon-svg

mkdir -p wp-content/themes/my-theme/assets/icons/linear
cp node_modules/fmicon-svg/icons/linear/home.svg wp-content/themes/my-theme/assets/icons/linear/
```

Commit `assets/icons`, so the site doesn't need `node_modules`.

### 2. Add a helper to `functions.php`

Add this to your theme's `functions.php`. It reads one icon file, sets its size, adds a class and an accessible name, and returns the SVG:

```php
function my_theme_icon( $name, $style = 'linear', $size = 24, $label = '' ) {
    $file = get_theme_file_path( "assets/icons/{$style}/{$name}.svg" );
    if ( ! file_exists( $file ) ) {
        return '';
    }

    $svg = file_get_contents( $file );
    $a11y = '' !== $label
        ? sprintf( 'role="img" aria-label="%s"', esc_attr( $label ) )
        : 'aria-hidden="true" focusable="false"';

    $svg = str_replace(
        'width="24" height="24"',
        sprintf( 'width="%d" height="%d"', (int) $size, (int) $size ),
        $svg
    );
    $svg = str_replace(
        '<svg ',
        sprintf( '<svg class="icon icon-%s icon-%s" %s ', esc_attr( $style ), esc_attr( $name ), $a11y ),
        $svg
    );

    return $svg;
}
```

The files come from your own theme, so they are safe to print. If you let editors pick an icon name, check it against a list of allowed names before you pass it to the helper.

### 3. Use it in a theme template

Print an icon next to a label. The text names the link, so the icon is hidden from screen readers:

```php
<a class="home-link" href="<?php echo esc_url( home_url( '/' ) ); ?>">
    <?php echo my_theme_icon( 'home', 'linear', 24 ); ?>
    <span>Home</span>
</a>
```

For an icon that stands alone, give it a label:

```php
<button class="menu-toggle" type="button">
    <?php echo my_theme_icon( 'menu', 'bold', 20, 'Open menu' ); ?>
</button>
```

### 4. Size and colour it with CSS

The line styles (`linear`, `outline`, `bold`, `bulk`, `twotone`, `broken` and `duotone`) are drawn in `currentColor`, so the icon follows the text colour and you can colour it with your theme's CSS:

```css
.home-link .icon {
    width: 1.25em;
    height: 1.25em;
    vertical-align: -0.2em;
    color: currentColor;
}

.home-link:hover .icon {
    color: #1265ec;
}
```

- `glass` and `glass-light` use their own gradients and masks, one tuned for dark backgrounds and one for light. `color` icons have their own bright colours. They do not follow the text colour, so leave them as imported.
- The `width="24" height="24"` attributes set the default size for images and for browsers that ignore CSS. The CSS rules above override them where they apply.
- To change the size of one icon, pass a different value as the third argument to `my_theme_icon()`, for example `32`.

## In the block editor

### Option A: a shortcode block

Register a shortcode in `functions.php` that calls the same helper:

```php
add_shortcode( 'fmicon', function ( $atts ) {
    $atts = shortcode_atts(
        array(
            'name'  => '',
            'style' => 'linear',
            'size'  => 24,
            'label' => '',
        ),
        $atts,
        'fmicon'
    );

    return my_theme_icon( $atts['name'], $atts['style'], (int) $atts['size'], $atts['label'] );
} );
```

Then add a **Shortcode** block in the editor and type:

```text
[fmicon name="home" style="linear" size="24"]
```

For a standalone icon, add a label: `[fmicon name="heart" style="bold" size="20" label="Favourite"]`. The block preview shows the icon, and the shortcode works in reusable blocks and in widgets that run shortcodes.

### Option B: a Custom HTML block

In a **Custom HTML** block, paste the SVG code from the icon's page on [fmicon.dev](https://fmicon.dev/icons), or keep the CDN `<img>` from above:

```html
<img src="https://cdn.jsdelivr.net/npm/fmicon-svg@1.4.1/icons/bold/arrow-circle-right.svg" width="24" height="24" alt="">
```

Use the Custom HTML block when you want a single icon in a post or page and don't need to change it from PHP. For a pattern that editors reuse across many pages, use the shortcode or a [reusable block](https://wordpress.org/documentation/article/reusable-blocks/) that contains it.

## Keep names the same as the package

Use the icon's slug as the file name and in the shortcode: the last part of its address on [fmicon.dev](https://fmicon.dev/icons), like `arrow-circle-right`. The style names are the same as in the `fmicon-svg` package: `linear` (the default), `outline`, `bold`, `bulk`, `twotone`, `broken`, `duotone`, `glass`, `glass-light` and `color`.

## Licence

The SVG files are MIT licensed. Some icons in the Brands and Payments categories are trademarks of their owners: use them only to point to that product or to show which payment methods you accept, and follow the owner's brand rules. [Payment logos](payment-logos.md) lists the payment marks.
