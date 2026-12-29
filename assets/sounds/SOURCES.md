# Notification sound sources

The native and web bundles use 16-bit, 44.1 kHz mono PCM WAV files in `assets/sounds/` and `public/sounds/`.

## Original sound effects

Run `node scripts/generate-notification-effects.mjs` to regenerate both copies of these twelve effects. They use seeded noise, filters and damped resonances without recorded samples. Each is calibrated to about −22 LUFS, measured with 500 ms of silence appended.

- `lagoon.wav` — A water drop and a collapsing air bubble
- `sunset.wav` — A gentle tap on a hollow wooden block
- `aurora.wav` — A single glassy impact with a shimmering tail
- `blossom.wav` — A soft rustle and a delicate tap on porcelain
- `forest.wav` — A twig snaps among rustling pine needles
- `harbor.wav` — A buoy bell ringing over gentle waves
- `dunes.wav` — A whisper of sand in the wind
- `neon.wav` — A quick electronic zip that dips in pitch
- `lavender.wav` — The gentle pop of a cork leaving a tiny glass bottle
- `reef.wav` — Tiny bubbles rising underwater
- `alpine.wav` — The crisp crunch of a step in fresh snow
- `cappadocia.wav` — The low rush of a hot-air balloon burner

## Existing recordings and synthesized effects

- `door_lock.wav` — Deadbolt Lock (Google Actions Sound Library)
- `cat_meow.wav` — Sweet Kitty Meow (Mixkit Free Sound Effects License)
- `keys_jingle.wav` — Keys Moving (Mixkit Free Sound Effects License)
- `door_knock.wav` — Knocking on a Thick Wooden Door (Mixkit Free Sound Effects License)
- `rain_drop.wav` — Heavy Rain Drops / Falling Rain (Mixkit Free Sound Effects License)
- `soft_chime.wav` — Relaxing Bell Chime (Mixkit Free Sound Effects License)
- `stove_fire.wav` — Custom synthesized gas-stove piezo spark + flame whoosh (16-bit 44.1kHz PCM)
- `cold_wind.wav` — Custom synthesized winter wind gust sweep (16-bit 44.1kHz PCM)
- `car_beep.wav` — Custom synthesized car central-lock double chirp (16-bit 44.1kHz PCM)
- `pill_shake.wav` — Custom synthesized plastic pill-bottle double rattle (16-bit 44.1kHz PCM)
- `power_switch.wav` — Custom synthesized tactile wall-switch / plug snap (16-bit 44.1kHz PCM)
- `timer_ding.wav` — Custom synthesized kitchen timer / alarm bell ding (16-bit 44.1kHz PCM)
- `dog_bark.wav` — Custom synthesized playful short double dog bark (16-bit 44.1kHz PCM)
- `card_beep.wav` — Custom synthesized NFC / contactless transit card beep (16-bit 44.1kHz PCM)
- `zipper_zip.wav` — Custom synthesized metallic bag zipper zip + slider snap (16-bit 44.1kHz PCM)
- `perfume_spritz.wav` — Custom synthesized double mist aerosol spritz (16-bit 44.1kHz PCM)
- `message_pop.wav` — Custom synthesized double chat bubble pop (16-bit 44.1kHz PCM)
- `cabin_chime.wav` — Custom synthesized classic aircraft seatbelt ding-dong chime (16-bit 44.1kHz PCM)
- `earbud_connect.wav` — Custom synthesized wireless Bluetooth pairing triad (16-bit 44.1kHz PCM)
- `paper_stamp.wav` — Custom synthesized document rubber approval stamp thud (16-bit 44.1kHz PCM)
- `bike_bell.wav` — Custom synthesized brass bicycle double-ring bell (16-bit 44.1kHz PCM)
- `coffee_pour.wav` — Custom synthesized hot coffee/tea ceramic mug pour (16-bit 44.1kHz PCM)
- `sparkle_shing.wav` — Custom synthesized crystalline sparkle gleam cascade (16-bit 44.1kHz PCM)
