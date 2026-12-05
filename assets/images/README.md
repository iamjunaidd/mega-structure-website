# Photo Guide

The website works without photos: a missing image is replaced automatically by a styled
blueprint-style placeholder. To add real photos, save them with the **exact file names below**
in the folder shown. No code changes are needed.

## Photo tips
- Use **your own real work**: finished projects, work in progress, the workshop and your team.
- **Landscape (horizontal)** photos unless noted. Shoot in daylight, keep the phone level and clear clutter from the frame.
- Export as **.jpg**, around **1600 px wide** (hero: 1920 px), **under 300 KB** each.
  Free compressors: [Squoosh](https://squoosh.app) or [TinyPNG](https://tinypng.com).
- File names are **lowercase with hyphens**, exactly as listed.

## 1. Main images: `assets/images/`

| File | What to photograph | Size |
|---|---|---|
| `hero.jpg` | Most impressive shot: a large finished shed/structure, or welding with sparks in the workshop. Dark, dramatic photos work best. | 1920 × 1080 |
| `about-workshop.jpg` | Workshop interior with welding or fabrication in progress (**portrait / vertical**) | 800 × 1000 |
| `about-site.jpg` | Team installing a structure on site (**square**) | 800 × 800 |
| `og-image.jpg` | Preview image shown when the link is shared on WhatsApp/Facebook (best project + logo) | 1200 × 630 |

## 2. Service cards (18): `assets/images/services/`

| # | File | Service | What to photograph |
|---|---|---|---|
| 01 | `industrial-shed.jpg` | Industrial Shed Fabrication | Finished industrial shed, exterior |
| 02 | `prefabricated-structure.jpg` | Prefabricated Industrial Structures | Prefab structure being assembled or completed |
| 03 | `factory-warehouse.jpg` | Factory & Warehouse Steel Structures | Steel frame / interior of a factory or warehouse |
| 04 | `machinery-fabrication.jpg` | Industrial Machinery Fabrication | Machine frame, base, guard or hopper you made |
| 05 | `industrial-platform.jpg` | Industrial Platforms & Structural Steel | Platform, mezzanine, catwalk or ladder |
| 06 | `racks-storage.jpg` | Racks & Storage Systems | Storage racks or shelving installed |
| 07 | `ms-gate.jpg` | MS Gates & Designer Gates | Designer, sliding or SS gate, front view |
| 08 | `safety-grill.jpg` | Metal Grills & Safety Grills | Window or safety grill installed |
| 09 | `rolling-shutter.jpg` | Rolling Shutters | Shop or godown shutter, closed |
| 10 | `railing-staircase.jpg` | Steel Railings & Staircases | SS railing or staircase (glass/wood if available) |
| 11 | `steel-window.jpg` | Steel & Iron Windows | Steel or iron window installed |
| 12 | `aluminium-door.jpg` | Aluminium Doors | Aluminium door installed |
| 13 | `pergola.jpg` | Pergolas & Outdoor Structures | Pergola or canopy on a terrace or garden |
| 14 | `metal-furniture.jpg` | Metal Furniture | Metal table, chair or bench set |
| 15 | `brass-work.jpg` | Brass & Decorative Metal Work | Close-up of brass or decorative work |
| 16 | `custom-fabrication.jpg` | Custom Metal Fabrication | Any unique custom job |
| 17 | `welding.jpg` | Welding, Cutting, Fitting & Assembly | Welder at work with sparks, close-up |
| 18 | `repair-maintenance.jpg` | Repair, Installation & Maintenance | Repair or installation in progress |

Size: 1200 × 750 (landscape). The centre of the photo is what shows best.

## 3. Project gallery: `assets/images/projects/`

Add as many projects as you like. Aim for **2–4 photos per category** (about 15–25 photos in total).
The gallery is controlled from **`js/config.js` → `projects`**:

```js
{ title: "Factory Shed, Kashipur", category: "sheds", image: "assets/images/projects/factory-shed-kashipur.jpg", size: "wide" },
```

| Category key | Filter label | Suggested photos |
|---|---|---|
| `sheds` | Industrial Sheds | Finished sheds, truss work, roofing |
| `prefab` | Prefabricated Structures | Prefab buildings, site assembly |
| `gates` | Gates & Grills | Gates, grills, safety grills |
| `shutters` | Rolling Shutters | Shop, godown and factory shutters |
| `railings` | Railings & Staircases | Railings, balconies, staircases |
| `architectural` | Windows, Pergolas & Furniture | Windows, doors, pergolas, furniture |
| `custom` | Custom Fabrication | Machinery parts, special jobs |

`size` is optional: `"wide"` makes a photo span 2 columns (best for wide landscape shots)
and `"tall"` makes it span 2 rows (best for vertical shots such as staircases and gates).
Size: 1200 × 900.
