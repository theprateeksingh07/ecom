# NOVAIRE — E-Commerce Specification & Guidelines

This document outlines the core design, technical constraints, architectural patterns, and success criteria for the NOVAIRE premium e-commerce platform.

---

## 1. Design Principles
* **Every element earns its place.** Avoid cosmetic clutter.
* **Function before decoration.** Every interactive detail should serve user comprehension.
* **Motion should communicate, not entertain.** Micro-interactions and transition animations must feel fluid, intentional, and performance-friendly.
* **Typography is the primary visual element.** Leverage typography hierarchy and space rather than graphic wrappers.
* **White space is a design element, not empty space.** Give elements room to breathe.
* **The interface should feel calm, confident, and timeless.** Use clean alignments, premium neutral palettes, and subtle borders.
* **Remove anything that doesn't improve the user's understanding or confidence.**

---

## 2. Component Acceptance Checklist
Every reusable component integrated into the codebase must satisfy the following criteria:
* **Responsive**: Behaves layout-correctly across mobile, tablet, and desktop viewports.
* **Accessible**: Adheres to WCAG contrast requirements and includes appropriate semantic elements and ARIA landmarks.
* **Keyboard Navigable**: Fully accessible using only keyboard events (`TAB`, `Space`, `Enter`, `Arrows`).
* **Touch Friendly**: Sized appropriately for mobile inputs (minimum target size `44px x 44px`) with fluid scrolling behavior.
* **Dark Mode Ready**: Styled cleanly to handle dark/light contrast swaps, even if dark mode is currently disabled in the configuration.
* **Animation Safe**: Honors browser-level accessibility settings (e.g. `prefers-reduced-motion`).
* **Type-Safe**: Strictly typed using TypeScript; avoid the use of `any` types.
* **Reusable**: Completely decoupled from specific page endpoints or domain-specific parent layouts.
* **Documented**: Clear JSDoc or inline comments explaining the component API, usage, and state flags.
* **No Console Warnings**: Clean execution without rendering warnings or performance alerts in the developer console.
* **No Hydration Warnings**: Properly structured elements that avoid client-vs-server HTML mismatches.

---

## 3. Production Constraints
* **No Unreplaceable Mocking**: Any mock implementations (e.g., product lists, tax calculations, shipping options) must be built using structures that map 1-to-1 to real APIs.
* **Separation of Concerns**: Decouple the UI rendering layer completely from stores, context layers, or business logic.
* **Centralized Configuration**: All properties (such as supported regions, currencies, endpoints, and asset parameters) must be stored in a unified config module.
* **No Hardcoding**: Avoid hardcoding visual parameters such as routes, currency tags, prices, and product keys.
* **Replaceable Data Sources**: Structure database queries, mock fetches, and catalog stores so that they can be replaced by external network APIs with minimal changes to the styling.

---

## 4. Future CMS Compatibility
* **Schema Independence**: The data schemas for products, collections, categories, and attributes must be designed independently of their frontend components.
* **CMS-Ready Architecture**: Prepare the structure to easily integrate with headless systems (e.g. Shopify, Medusa, Saleor, Strapi, Sanity, or a custom CMS API).
* **Dynamic Data Assumptions**: Do not design layouts assuming product attributes or stock counts are static, local constants.

---

## 5. Internationalization (i18n)
The application architecture must facilitate easy scaling to global markets. Ensure the code avoids assumptions that restrict support for:
* **Multiple Currencies**: Decouple numerical prices from localized currency prefixes (e.g., dynamically format based on locale).
* **Multiple Languages**: Place all user-facing strings into dictionary objects or locale files.
* **Region-Based Shipping**: Support shipping rate calculations based on geographical delivery regions.
* **Region-Based Taxes**: Maintain flexibility for varying tax rates and duty fees.

---

## 6. Analytics Hooks
Incorporate centralized tracking placeholders within key actions (such as adding items to cart, checkout progress, and successful checkout validation):
* Google Analytics 4 hooks.
* Meta Pixel event dispatchers.
* Microsoft Clarity scripts.
* Server-side tracking hooks.

---

## 7. Homepage Strategic Flow
To elevate brand storytelling and aspiration, the homepage must follow a deliberate, editorial layout flow. It should not mimic high-density retail platforms:
1. **Editorial Hero Campaign**: Strong visual statement establishing identity.
2. **Brand Manifesto**: Text-focused section laying out brand philosophy and core values.
3. **Featured Collection**: Highlighting a signature subset of products.
4. **New Arrivals**: Introducing fresh cuts and styles.
5. **Materials and Craftsmanship**: Explaining fabric details, tactile standards, and tailoring.
6. **Lifestyle Imagery**: Immersive visual compositions showing garments in context.
7. **Best Sellers**: Displaying verified popular products.
8. **Customer Trust & Reviews**: Reinforcing quality with buyer feedback.
9. **Newsletter Sign-up**: Clean sign-up field for studio updates.
10. **Footer**: Minimalist page directory and social paths.

---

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

## 🏆 Success Criterion
Every screen should look polished enough that, if shown without branding, users could reasonably believe it was designed by a world-class digital agency for a premium global fashion house. The experience should prioritize clarity, confidence, speed, and timeless design over novelty or visual excess.

