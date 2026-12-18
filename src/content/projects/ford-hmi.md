---
title: Ford Mondeo · 12.3-inch Cluster
subtitle: An instrument cluster that became the reference for other Ford vehicle lines.
section: work
size: feature
order: 1
year: 2024 – 2025
client: Ford × Accenture
role: UX/UI Designer · Instrument cluster lead
team: Accenture HMI team with Ford China
tools: Figma · design system · physical HMI test bench
summary: Ford’s first-generation head unit was slow and drew constant complaints, while EV makers shipped new experiences with every update. I led the instrument-cluster design for Redwood 2.0 end to end - from UX strategy to the design system - and tested it on real hardware.
tags: ['Automotive HMI', '12.3-inch instrument cluster', 'Design system', 'Physical HMI test bench']
statement: "Redwood 2.0 is Ford’s next-generation in-car system, built as one HMI language with *Ford North America*. The *542 programme (the new Mondeo)* was its lead project and became the benchmark for Ford and Lincoln vehicle lines. Our team carried it from early 2024. I designed the 12.3-inch instrument cluster, from UX strategy to design system.\nTwo themes: dark and light."
info:
  - { label: 'Role', value: 'UI/UE design' }
  - { label: 'Team lead', value: 'Zijian Li' }
  - { label: 'Client lead', value: 'Roxane Ma' }
tint: '#ecdcab'
cover: /images/ford/cover-poster.jpg
video: /video/ford-hmi-cover.mp4
coverStyle: video
links:
  - label: 'New Mondeo interior'
    url: 'https://www.ford.com.cn/car/allnewmondeo/mondeo'
  - label: 'Mondeo Sport Edition interior'
    url: 'https://www.ford.com.cn/car/allnewmondeo/sportedition'
gallery:
  - - { src: /video/ford-cluster-film.mp4, poster: /images/ford/01-film-still.jpg, alt: 'The cluster from power-on through navigation, ADAS and Classic mode to the trip summary' }
  - - { src: /images/ford/02-interior.jpg, alt: 'Mondeo Sport Edition interior with the 12.3-inch cluster and the centre screen. Photo: Ford China' }
  - - { src: /images/ford/03-architecture.jpg, alt: 'Cluster information architecture: always-on bar, basic information, function area, warnings, and the areas the wheel hides' }
  - - { src: /images/ford/04-mode-focus.jpg, alt: 'Driving Focus mode' }
  - - { src: /images/ford/04-mode-one.jpg, alt: 'One Gauge mode' }
    - { src: /images/ford/04-mode-classic.jpg, alt: 'Classic mode' }
  - - { src: /images/ford/05-adas.jpg, alt: 'ADAS views: cruise, lane keeping, lane centring, lane change' }
  - - { src: /images/ford/06-cards.jpg, alt: 'Cards: tyres, hybrid, brake coach, compass' }
    - { src: /images/ford/06-warnings.jpg, alt: 'Warnings and the trip summary' }
---

<div class="stats stats--lead">
  <div><strong>542 MCA</strong>delivered programme</div>
  <div><strong>1 → many</strong>benchmark for other vehicle lines</div>
  <div><strong>On hardware</strong>validated on a physical test bench</div>
</div>

## Basic information

Drivers can choose between three modes: **Driving Focus**, **One Gauge** and **Classic**. All content falls into three card types: driver information, warnings and pop-ups. ADAS (Advanced Driver Assistance Systems) gets its own live view: lanes, the car ahead and the set speed, readable in a single glance.

## The challenge

A cluster is read in fractions of a second, at speed and in every light. It had to stay calm and glanceable and follow the North American design language, while still feeling like a new generation of Ford.

**Working across teams.** With the navigation team, we defined how cruising and navigation states appear on the cluster: complete, but never competing with turn-by-turn guidance or the core gauges.

**Testing on real hardware.** We ran iterative user tests on a physical HMI test bench. We checked interaction timing and visual and haptic feedback on the hardware, then fed the results back into the development team. The bench was the first place we could prove the design was both beautiful and ergonomic, with every element legible and within safety rules.

It also led to one major revision of the gauges: the Classic gauge lacked depth and the aesthetic of speed. Overnight, we worked out two to three buildable alternatives. Thanks to a well-built component system, even a change this big only meant updating the component library.
