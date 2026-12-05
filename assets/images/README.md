# Image Guide

The website works without any photos: a missing image is replaced automatically by a styled
blueprint-style placeholder. To use real photographs, save them with the **exact file names
below**. No code changes are needed.

**Tips:** Use your own real project photos. Export them as `.jpg` at about 75–80% quality,
keep each file **under 250 KB**, and use landscape orientation unless noted.
Free tools: [Squoosh](https://squoosh.app) or [TinyPNG](https://tinypng.com).

## Main images

| File | Used for | Suggested size |
|---|---|---|
| `hero.jpg` | Homepage hero background (dark, dramatic workshop/site photo works best) | 1920 × 1080 |
| `about-workshop.jpg` | About section, large image (portrait) | 800 × 1000 |
| `about-site.jpg` | About section, small square image | 600 × 600 |
| `og-image.jpg` | Preview image when the link is shared on WhatsApp/Facebook | 1200 × 630 |

## Service cards: `services/`

| File | Service |
|---|---|
| `industrial-shed.jpg` | Industrial Shed Fabrication |
| `prefabricated-structure.jpg` | Prefabricated Industrial Structures |
| `factory-warehouse.jpg` | Factory & Warehouse Steel Structures |
| `machinery-fabrication.jpg` | Industrial Machinery Fabrication |
| `industrial-platform.jpg` | Industrial Platforms & Structural Steel |
| `ms-gate.jpg` | MS Gates & Designer Gates |
| `safety-grill.jpg` | Metal Grills & Safety Grills |
| `rolling-shutter.jpg` | Rolling Shutters |
| `railing-staircase.jpg` | Steel Railings & Staircases |
| `custom-fabrication.jpg` | Custom Metal Fabrication |
| `welding.jpg` | Welding, Cutting, Fitting & Assembly |
| `repair-maintenance.jpg` | Repair, Installation & Maintenance |

Suggested size: 800 × 500.

## Project gallery: `projects/`

The gallery is controlled from **`js/config.js` → `projects`**. Each entry has a title, a category
and an image path. To add, remove or reorder projects, edit that list. Suggested size: 1200 × 900.

```js
{ title: "Factory Shed, Kashipur", category: "sheds", image: "assets/images/projects/my-shed.jpg", size: "wide" },
```

Categories: `sheds`, `prefab`, `gates`, `shutters`, `railings`, `custom`.
`size` is optional: `"wide"` spans 2 columns and `"tall"` spans 2 rows.
