# Birthday Countdown
This website features a beautifully designed birthday countdown landing page, followed by an unforgettable celebration experience once the timer reaches zero.

Created especially for couples who may be miles apart physically, but are always connected at heart, this project turns distance into something magical — making every second count until the special moment arrives. 💫

## Features

- **Sunset gradient background** - Purple to orange warm tones
- **Floating sakura petals** - Gentle falling animation with sway effect
- **Glowing sun** - Pulsing sun with rotating rays
- **Sparkle particles** - Twinkling stars effect
- **Glassmorphism card** - Modern frosted glass countdown display
- **Responsive design** - Works on mobile and desktop
- **Celebration mode** - Special animation when countdown ends
- **Surprise continuation** – A special interactive experience unlocks once the countdown reaches zero ✨

## Files

```
countdown/
├── index.html      # Landing page
├── countdown.css   # Compiled CSS styles
├── countdown.scss  # SCSS source (optional)
├── countdown.js    # Countdown logic & animations
├── main.html       # Surprise page (linked after countdown)
└── README.md
```

## Usage

1. Edit the target date in `countdown.js`:
   ```javascript
   const CONFIG = {
       targetDate: new Date(2026, 2, 2, 0, 0, 0, 0), // Year, Month (0-indexed), Day
       // ...
   };
   ```
   > Note: Months are 0-indexed (January = 0, March = 2)

2. Upload a song (Background playback for landing page) in the root directly as mp3 format and change the name accordingly inside <audio></audio> tag in index.html

3. Personalize the celebration page by editing these lines in `main.html`:

    | Line | What to Change |
    |------|----------------|
    | 6 | Page title in browser tab |
    | 1265 | Birthday heading (e.g., "Happy 21st Birthday!") |
    | 1345 | Personal message and recipient's name |

## Customization

### Colors
Edit CSS variables in `countdown.css`:
```css
:root {
    --bg-gradient-start: #1a0533;
    --bg-gradient-end: #ff6b35;
    --petal-pink: #ffb7c5;
    --accent-color: #ff6b9d;
}
```

### Animation Speed
Adjust in `countdown.js`:
```javascript
const CONFIG = {
    petalCount: 25,      // Number of petals
    sparkleCount: 15,    // Number of sparkles
};
```



## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## License

MIT
