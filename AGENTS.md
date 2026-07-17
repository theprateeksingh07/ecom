<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# E-Commerce Project Specifications & Guidelines

## 1. Design Principles
* Every element earns its place.
* Function before decoration.
* Motion should communicate, not entertain.
* Typography is the primary visual element.
* White space is a design element, not empty space.
* The interface should feel calm, confident, and timeless.
* Remove anything that doesn't improve the user's understanding or confidence.

## 2. Component Acceptance Checklist
Every reusable component must satisfy the following checklist:
- [ ] **Responsive**: Behaves correctly on mobile, tablet, and desktop screens.
- [ ] **Accessible**: Adheres to WCAG guidelines, including color contrast and aria attributes.
- [ ] **Keyboard Navigable**: Fully usable via TAB, Enter, Space, and Arrow keys.
- [ ] **Touch Friendly**: Clean click targets (>44x44px) and fluid touch gestures on mobile devices.
- [ ] **Dark Mode Ready**: Styled for dark/light adaptability, even if dark mode is currently disabled.
- [ ] **Animation Safe**: Honors `prefers-reduced-motion` settings.
- [ ] **Type-Safe**: Written in TypeScript with strict typing (no `any`).
- [ ] **Reusable**: Configurable props, decoupled from specific page contexts.
- [ ] **Documented**: Inline docstrings or comments explaining usage, props, and side effects.
- [ ] **No Console Warnings**: Free of React, styling, or hydration errors in console logs.
- [ ] **No Hydration Warnings**: Built using client/server rendering hydration best practices.

## 3. Production Constraints
* **No Unreplaceable Mocking**: Do not write mock implementations that cannot be seamlessly swapped out with real API integrations later.
* **Separation of Concerns**: Decouple the user interface (UI) components from backend business logic, stores, or fetching logic.
* **Centralized Configuration**: Keep all configurations (API endpoints, regional options, settings) in a unified config layer.
* **No Hardcoding**: Avoid hardcoding routes, prices, currency formats, and product data within visual elements.
* **Replaceable Data Sources**: Structure the architecture so every data source can easily be replaced by an external API or CMS.

## 4. Future CMS Compatibility
* Design the product schema to be entirely independent of the UI representation.
* Keep CMS integration points (Shopify, Medusa, Saleor, Strapi, Sanity, or custom backends) decoupled so the catalog data source can be changed with minimal impact on frontend styling.
* Assume product data is dynamic (prices, availability, options, inventory counts).

## 5. Internationalization (i18n)
Avoid rigid structures that prevent future scaling to international markets. The architecture must accommodate:
* Multiple currencies and formatting.
* Multiple languages and localization tables.
* Region-based shipping calculations and carriers.
* Region-based taxes and duty rules.

## 6. Analytics Hooks
Provide clean, centralized hook placeholders to easily inject tracking later:
* Google Analytics 4 (page view, conversion events).
* Meta Pixel (add-to-cart, purchase events).
* Microsoft Clarity (session recording scripts).
* Server-side event tracking hooks.

## 7. Strategic Homepage Flow
Rather than overloading the homepage with products immediately (Amazon-style), the flow must tell an aspirational brand story. The page structure should strictly follow:
1. **Editorial Hero Campaign**
2. **Brand Manifesto**
3. **Featured Collection**
4. **New Arrivals**
5. **Materials and Craftsmanship**
6. **Lifestyle Imagery**
7. **Best Sellers**
8. **Customer Trust & Reviews**
9. **Newsletter Sign-up**
10. **Footer**

## 8. Premium Frontend Refinements
To elevate the site to luxury standards, implement the following visual, motion, and structural refinements:
* **Typography Polish**:
  * **Hero Text**: Split into separate stacked lines (e.g. `ELEVATED` / `ESSENTIALS`), sized 96px–120px on desktop, with tighter letter spacing, generous line height, and whitespace margins.
  * **Product Titles**: Slightly lighter font-weight, perfect baseline alignment with prices, more bottom spacing, and slightly smaller price tags.
  * **Reading Width**: Limit paragraph width to 60–75 characters max to improve readability.
* **Mathematical Spacing Rhythm**: Apply a strict modular spacing scale for paddings/margins: `8px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`. Every layout section must adhere strictly to these values.
* **Consistent Image Aesthetics**:
  * **Visual Cohesion**: Avoid mixing photography styles. Use uniform lighting, camera angles, backgrounds, crops, and shadows.
  * **Hover Effect**: Use a subtle image hover interaction consisting of a soft crossfade, `1.03x` scale zoom, slight brightness shift, and perspective depth instead of an instant swap.
* **Restrained Motion Guidelines**:
  * **Product Cards**: Limit hover translations to `translateY(-2px)` and image scale to `1.02` with a `220ms` duration. Avoid shadows, rotations, and glows.
  * **Buttons**: Provide physical feedback on hover (slightly darker background, `1px` active offset click movement, and soft cubic easing).
* **Minimalist Navigation**: Restrain active nav states to subtle weight changes, opacity transitions, or thin underlines instead of bold states.
* **Product Card Layout**:
  * Focus on generous whitespace and clean border dividers.
  * Display Title, Price, and Color swatches in a clear hierarchy.
  * Reveal actions (Quick Add, Wishlist, View Details) on hover with a soft fade transition.
* **Cart Animations (Micro-interactions)**:
  * Animate the addition of items: image thumbnail fly animation towards cart, cart count badge morphing, smooth cart drawer slide-out, and rolling number count-up for the subtotal.
* **Structured Checkout Flow**: Break checkout into a clean multi-step process with a top progress tracker (Shipping -> Delivery -> Payment -> Review).
* **Elegant Empty States**: Avoid generic "No Products Found" texts. Use soft brand copy (e.g., *"Nothing here yet. Try exploring our latest arrivals."*).
* **Scroll Experience**: Implement subtle entry transitions for page sections (Fade + `12px` translation + staggering delays) to create a connected feel.
* **Icon Consistency**: All icons must share matching stroke weights, optical sizes, padding, and hover transitions.
* **Button Standardization**: Enforce uniform height, border-radius, font-family, transitions, and state styles (hover/active/disabled) across all buttons to build brand trust.
* **Simple Form Layouts**: Place labels above input fields, maintain generous spacing, use minimal borders, and implement clean focus rings with no unnecessary placeholders.
* **Skeleton Loaders**: Avoid crude text loaders. Use custom CSS skeletons that replicate the final UI layouts.
* **Fashion-Oriented Microcopy**:
  * Use *"Add to Bag"* instead of *"Buy Now"*.
  * Use *"Secure Checkout"* instead of *"Checkout"*.
  * Highlight customer trust (e.g. *"Easy 30-Day Returns"*).
* **Mobile Optimization**: Prioritize fewer visible elements at once, larger touch targets (>= 44px), and spacious padding instead of shrinking desktop layouts.
* **Performance Optimization**: Preload hero images, preload typography files, leverage `next/image` optimization, avoid cumulative layout shifts (CLS), and defer non-critical assets below the fold.
* **Harmonious Brand Voice**: Write sentences that speak with quiet confidence (e.g. *"Crafted from premium heavyweight cotton. Designed for everyday wear. Made to last beyond seasons."*).
* **Optional Sound Design**: Subtly integrate togglable, ultra-short audio cues for actions like *Add to Bag* or *Order Confirmed*, with a global option to disable them.
* **Invisible Polish**: Ensure matching border radiuses on all cards/images, absolute alignment to grid baselines, and shared easing curves for all animations.

---

### 🏆 Success Criterion
Every screen should look polished enough that, if shown without branding, users could reasonably believe it was designed by a world-class digital agency for a premium global fashion house. The experience should prioritize clarity, confidence, speed, and timeless design over novelty or visual excess.


