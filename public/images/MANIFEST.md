# PT. Indoboiler Asset Manifest

Semua gambar dirender melalui `SafeImage` sehingga file yang belum tersedia tetap tampil rapi tanpa broken image icon.

## Temporary Dummy Assets (`DUMMY` — Replace Before Production)

Aset sementara di bawah `/images/dummy/` digunakan untuk memverifikasi framing, rasio aspek (`16:9`, `1:1`), kontras scrim, dan visual hierarchy sebelum foto asli PT. Indoboiler tersedia.

| Status | Temporary Dummy Path | Aspect Ratio | Target Real Asset Path | Usage |
| --- | --- | --- | --- | --- |
| `DUMMY` | `/images/dummy/logo-indoboiler-dummy.svg` | `1:1` | `/images/brand/logo-indoboiler.png` | Header brand logo |
| `DUMMY` | `/images/dummy/hero-boiler-facility.svg` | `16:9` | `/images/facility/head-office-workshop.jpg` | Home Hero slider slide 1 (boiler & pressure vessel facility) |
| `DUMMY` | `/images/dummy/hero-steam-piping.svg` | `16:9` | `/images/field/wtp-plant.jpg` | Home Hero slider slide 2 (water treatment & steam piping) |

## Target Production Asset Slots

| Asset Path | Aspect Ratio | Usage |
| --- | --- | --- |
| `/images/brand/logo-indoboiler.png` | `1:1` | Header brand logo |
| `/images/facility/head-office-workshop.jpg` | `16:9` | Head Office & Workshop card / Home Hero |
| `/images/products/samsolution-se.jpg` | `16:9` | Samsolution Boiler System SE Series |
| `/images/certs/lrqa-ukas.png` | `4:3` | ISO 9001 / 45001 / 37001 (LRQA/UKAS) |
| `/images/certs/asme-stamps.png` | `4:3` | ASME S, U, R stamps |
| `/images/clients/*.png` | `3:1` | Client trust strip logos |
| `/images/field/boiler-repair.jpg` | `16:9` | Scope: Boiler Repair |
| `/images/field/boiler-maintenance.jpg` | `16:9` | Scope: Boiler Service & Maintenance |
| `/images/field/wtp-plant.jpg` | `16:9` | Water Treatment System section |
| `/images/field/boiler-inspection-collage.png` | `16:9` | Manufacture Boiler: ultrasonic thickness gauge & tube-sheet inspection |
| `/images/field/field-team-group.jpg` | `16:9` | Manufacture Boiler: engineering/field crew group photo |
| `/images/field/horizontal-boiler-unit.jpg` | `16:9` | Manufacture Boiler: horizontal boiler with burner & piping |
| `/images/field/boiler-plant-exterior.jpg` | `16:9` | Rental Boiler: industrial boiler plant exterior structure |
| `/images/field/boiler-piping-valves.jpg` | `16:9` | Rental Boiler: valves, pumps, and steam piping insulation |
| `/images/field/boiler-interior-inspection.jpg` | `16:9` | Rental Boiler: internal boiler inspection crew |
| `/images/field/ducting-plant-exterior.jpg` | `16:9` | Layanan Lainnya: exterior ducting & plant piping structure |
| `/images/field/dust-collector-bag-filter.jpg` | `16:9` | Layanan Lainnya: hopper / dust collector & bag filter housing |
| `/images/field/indoboiler-crew-safety-board.jpg` | `16:9` | Energy Saving: Indoboiler technicians by plant safety signage |
| `/images/field/energy-plant-collage.jpg` | `16:9` | Energy Saving: refinery/power-plant & welding installation reference |
| `/images/field/ro-system-diagram.jpg` | `16:9` | Reverse Osmosis: boiler feedwater & steam cycle flow diagram |
| `/images/field/indoboiler-clients-collage.jpg` | `16:10` | Pelanggan Kami: industrial clients collage fallback |
