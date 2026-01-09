# IBIC Image Compare Component

A React component for comparing original and compressed images side-by-side with an interactive slider.

## Features

- **Interactive Slider**: Drag to reveal/hide portions of each image
- **Keyboard Navigation**: Use arrow keys to adjust the slider position
- **Touch Support**: Works on mobile devices with touch gestures
- **File Size Display**: Shows original and compressed file sizes with compression percentage
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Full ARIA labels and keyboard support
- **WordPress Integration**: Works seamlessly with WordPress i18n

## Installation

From the `ibic-compare` directory:

```bash
npm install
```

## Development

### Build the component
```bash
npm run build
```

This will create the production build in `../../dist/ibic-compare/`

### Run Storybook for development
```bash
npm run storybook:dev
```

This will start Storybook on port 50241

### Build Storybook
```bash
npm run storybook:build
```

## Usage

### In WordPress/PHP

Include the built script in your WordPress plugin or theme:

```php
wp_enqueue_script(
    'ibic-image-compare',
    plugin_dir_url(__FILE__) . 'assets/dist/ibic-compare/index.js',
    array('wp-element', 'wp-i18n'),
    '1.0.0',
    true
);
```

Then in your HTML:

```html
<div id="my-image-compare"></div>

<script>
    window.renderIbicImageCompare({
        elementId: 'my-image-compare',
        originalImage: '/path/to/original.jpg',
        compressedImage: '/path/to/compressed.jpg',
        originalSize: 2048000,  // in bytes
        compressedSize: 512000, // in bytes
        sliderPosition: 50,     // 0-100
        width: '800px',
        height: '600px'
    });
</script>
```

### As a React Component

```jsx
import { ImageCompare } from 'ibic-compare';

function MyComponent() {
    return (
        <ImageCompare
            originalImage="/path/to/original.jpg"
            compressedImage="/path/to/compressed.jpg"
            originalSize={2048000}
            compressedSize={512000}
            sliderPosition={50}
            labels={{
                original: 'Before',
                compressed: 'After'
            }}
            width="800px"
            height="600px"
            className="my-custom-class"
        />
    );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `originalImage` | string | required | URL of the original image |
| `compressedImage` | string | required | URL of the compressed image |
| `originalSize` | number | - | Size of original image in bytes |
| `compressedSize` | number | - | Size of compressed image in bytes |
| `sliderPosition` | number | 50 | Initial position of the slider (0-100) |
| `labels` | object | `{ original: 'Original', compressed: 'Compressed' }` | Custom labels |
| `width` | string | '100%' | Width of the component |
| `height` | string | 'auto' | Height of the component |
| `className` | string | - | Additional CSS class |

## Keyboard Controls

- **Arrow Left**: Move slider left by 5%
- **Arrow Right**: Move slider right by 5%

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers with touch support

## Scripts

- `npm run build` - Build for production
- `npm run lint:js` - Lint JavaScript files
- `npm run lint:css` - Lint CSS files
- `npm run format` - Format code with Prettier
- `npm run test:unit` - Run unit tests
- `npm run storybook:dev` - Start Storybook development server
- `npm run storybook:build` - Build Storybook for deployment

## License

This component is part of the IBIC WordPress plugin.
