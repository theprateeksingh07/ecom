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

---

### 🏆 Success Criterion
Every screen should look polished enough that, if shown without branding, users could reasonably believe it was designed by a world-class digital agency for a premium global fashion house. The experience should prioritize clarity, confidence, speed, and timeless design over novelty or visual excess.

