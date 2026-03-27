# Game Concept: Industrial Terrain

Created on: 2026-03-26
Version: 1.0

---

## 1. One-Sentence Concept

> [Who] [does what] [repeats what kind of decisions] [to create what kind of emotional experience]

```
A game where a builder strategically places factories across varied terrain, repeatedly deciding how to route resources and energy efficiently, to experience the satisfaction of watching a complex production network run flawlessly.
```

### Core Elements

| Element | Description |
|---------|-------------|
| **Who** | A builder/industrial planner |
| **Does what** | Places factories across varied terrain types |
| **Repeats what decisions** | How to route resources and energy efficiently |
| **Becomes what experience** | Satisfaction of flawless automation |

---

## 2. Target Experience

### Playtime

| Item | Time |
|------|------|
| One run | Endless (4+ hours typical) |
| Session | 30-90 min |

### Complexity Level

- First-play understanding: Tutorial required
- Rule explanation time: 10-15 min
- Mastery depth: High (Factorio-level complexity)

### Input Density

Calm and thoughtful - No time pressure, think before acting

### What You Will NOT Do List

- [x] No combat/enemies
- [x] No multiplayer
- [x] No narrative/story
- [x] No monetization

---

## 3. Reference Game Decomposition

### Reference Game: Factorio

| Perspective | Adopt | Discard | Reason |
|------|-----------|--------|------|
| Decision frequency | ✅ Medium-High | — | Constant decisions about placement and routing |
| Randomness | ✅ Procedural map | — | Different terrain each playthrough |
| Persistent progression | ✅ Research tree | — | 30+ building progression |
| Resource management | ✅ Multiple resources | — | 16+ resource types |
| Failure penalty | Soft failure | Combat/Biters | No enemies in this game |
| Player-skill dependency | ✅ Planning skills | — | Efficiency optimization |
| Information visibility | ✅ See all networks | — | Energy/water network visualization |

### Differentiation Point

```
Unlike Factorio's combat pressure, this game is a zen-like optimization sandbox where players focus purely on production efficiency across procedurally generated terrain, progressing from stone tools to carbon fiber with no external threats.
```

### Building Progression Overview

| Tier | Buildings | Resources | Key Mechanic |
|------|-----------|-----------|--------------|
| 1 - Primitive | Lumberjack hut, Small stone mine | Round wood, Stone | Basic gathering |
| 2 - Processing | Carpenter, Charcoal kiln | Planks, Charcoal | First conversion |
| 3 - Industrial | Iron mine, Steel smelter | Iron ore, Iron, Steel | Energy introduced |
| 4 - Advanced | Glass factory, Concrete plant | Sand, Glass, Concrete, Water | Water pipes |
| 5 - Modern | Oil rig, Chemical plant | Crude oil, Plastic | Oil processing |
| 6 - Future | Carbon lab, Glass fiber lab | Carbon fiber, Glass fiber | Infinite optimization |

### Terrain System

| Terrain | Available Resources | Special Buildings |
|---------|---------------------|-------------------|
| Forest (Rừng) | Round wood | Sawmill |
| Mountain (Núi) | Stone, Coal, Iron | Large mines |
| Plains (Đồng bằng) | Sand | Concrete, Glass, Labs |
| Coast (Bờ biển) | Water, Sand | Water pump, Oil rig |
| Sea (Biển) | Water, Oil | Oil rig, Hydro plant |

---

## 4. Experience Intensity Curve

```
00:00-30:00  Understanding Phase - Basic resources (wood, stone)
30:00-02:00  Early Expansion - First automation (planks, charcoal)
02:00-04:00  Industrial Growth - Steel and energy systems
04:00-06:00  Complex Networks - Water, glass, concrete
06:00-08:00  Advanced Logistics - Oil, plastics, solar
08:00+       Mastery Phase - Carbon fiber, infinite optimization
```

| Time | Phase | Decision Content | Decision Weight |
|------|-------|------------------|-----------------|
| 00:00-30:00 | **Survival Basics** | Where to place first wood/stone gatherers | Light |
| 30:00-02:00 | **First Chains** | How to route wood → planks → basic buildings | Medium |
| 02:00-04:00 | **Energy Planning** | Where to place batteries, how to connect grids | Medium-Heavy |
| 04:00-06:00 | **Network Complexity** | Managing water pipes + energy cables simultaneously | Heavy |
| 06:00-08:00 | **Advanced Routing** | Oil processing, multiple parallel production lines | Heavy |
| 08:00+ | **Infinite Optimization** | Rebuilding for efficiency, mega-factories | Maximum |

### Key Intensity Drivers

1. **Routing Complexity** - Main bottleneck: belts, pipes, cables
2. **Terrain Constraints** - Must build specific buildings on specific terrain
3. **Energy Management** - Batteries, cables, distance limitations
4. **Water Networks** - Pumps, reservoirs, pipes

---

## 5. Concept Validation

| Question | Answer | Notes |
|------|------|------|
| Can you explain one run in 30 seconds? | ✅ YES | "Build factories across terrain to automate production from wood to carbon fiber" |
| Can you explain the fun in terms of "decisions"? | ✅ YES | Decisions about placement, routing, and efficiency optimization |
| Is there a reason players will want to try again after failure? | ✅ YES | New procedural map, better optimization strategies |
| Can you state in one sentence what differs from existing games? | ✅ YES | No combat, pure zen optimization with terrain-based placement |
| Can this be built with current technology/resources? | ✅ YES | 2D tile-based game, well-understood tech |

### Validation Result

- [x] All YES -> Proceed to technical design

---

## Next Steps

- [ ] Create technical design document
- [ ] Define prototype scope (Tier 1-3 buildings only)
- [ ] Create MVP feature list
- [ ] Design UI/UX for resource networks visualization
- [ ] Prototype procedural terrain generation

---

## Appendix: Full Building List (from GEM.txt)

### Tier 1 - Primitive
1. KHO (Storage) - uses Round wood
2. ROAD - uses Stone
3. LUMBERJACK HUT - uses Stone → produces Round wood
4. SMALL STONE MINE - uses Round wood → produces Stone

### Tier 2 - Processing
5. CARPENTER - uses Round wood → produces Planks
6. CHARCOAL KILN - uses Stone → produces Charcoal from Round wood

### Tier 3 - Industrial
7. IRON MINE - uses Planks → produces Iron ore
8. IRON SMELTER - uses Stone + Planks → produces Iron from Charcoal + Iron ore
9. SURFACE COAL MINE - uses Planks + Iron → produces Coal
10. SMALL STEEL MILL - uses Planks + Iron → produces Steel from Coal + Iron

### Tier 4 - Energy & Water
11. WIND TURBINE - uses Steel → produces Energy (stored in Battery)
12. BATTERY - uses Steel (links energy networks beyond 1 tile)
13. CABLE - uses Steel (connects energy producers/consumers to Battery)
14. SAWMILL - uses Planks + Steel → produces Planks from Energy (must be on Forest)
15. GRAVEL PIT - uses Planks + Steel → produces Sand from Energy (Plains/Coast)
16. LARGE STONE MINE - uses Planks + Steel → produces Stone from Energy (Mountain)
17. COAL MINE - uses Planks + Steel → produces Coal from Energy (Mountain)
18. GLASS FACTORY - uses Planks + Steel → produces Glass from Energy + Sand (Plains)
19. WATER PUMP - uses Steel + Glass → produces Water from Energy (Coast/Sea)
20. RESERVOIR - uses Steel + Glass (stores Water, Plains only)
21. PIPE - uses Glass (connects water producers/consumers to Reservoir)
22. HYDRO PLANT - uses Steel + Glass → produces Energy (Coast)

### Tier 5 - Advanced
23. CONCRETE PLANT - uses Steel + Glass → produces Concrete from Stone + Sand + Water (Plains)
24. LARGE STEEL MILL - uses Concrete + Glass → produces Steel from Energy (Mountain)
25. COAL POWER PLANT - uses Concrete + Glass → produces Energy from Coal (Plains)
26. OIL RIG - uses Concrete + Glass → produces Crude Oil from Energy (Sea/Coast)
27. CHEMICAL PLANT - uses Concrete + Glass → produces Plastic from Energy + Crude Oil + Coal (Plains)
28. SOLAR PANEL - uses Glass + Plastic → produces Energy

### Tier 6 - Future
29. GLASS FIBER LAB - uses Glass + Plastic → produces Glass Fiber from Iron + Energy + Water + Glass + Plastic (Plains)
30. CARBON LAB - uses Glass Fiber + Plastic → produces Carbon Fiber from Coal + Energy + Crude Oil + Glass Fiber + Plastic (Plains)
