# Public navigation and homepage review

The shared header had a long, flat mobile list with a hard-coded final index. The compact layout hid the quote action. The desktop ArrowDown handler read a React event after dispatch and a visibility transition delayed link focus. A browser run on the original branch reproduced the exception.

The mobile dialog now groups the same destinations using the Astryx useCollapsible hook. A visitor can change theme, close the menu or request a quote directly. The current group opens on entry. The dialog clears the scroll lock on desktop resize. Dropdown links on desktop become focusable immediately and Escape returns to the trigger.

The homepage keeps its original artwork, orange palette, service routes and conversion targets. The intro now gives two concrete examples of work. Stable SVG targets highlight individual network connections on hover with no new animation loop. Pause and reduced motion disable the effect.

## Review checks

- At 375 px, open the menu before and after scrolling. Expand Solutions and check Services. Change theme and close with Escape. Check focus returns to the opener. Open again and resize above 1180 px. The main content should scroll normally.
- At desktop width, focus Company, press ArrowDown to enter About Us, then Escape. Confirm the button regains focus. Check the homepage in reduced motion and both themes.
- Run the production build and the home-experience, public-premium and phase-one-seo validation scripts against a local production server.

Hallmark's static check on generated HTML also flagged existing section labels, long-form content and punctuation. These were retained where they organize the service catalogue or support search coverage. The static HTML check does not see external stylesheets. It is not an accessibility certification. No client data or code was sent to 21st MCP. Authentication was unavailable.
