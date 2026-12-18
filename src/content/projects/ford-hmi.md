---
title: Ford Mondeo · 12.3-inch Cluster
subtitle: An instrument cluster that became the reference for other Ford vehicle lines.
section: work
size: feature
order: 1
year: '06.2024–06.2025'
client: Ford × Accenture
role: UX/UI Designer · Instrument cluster lead
team: Accenture HMI team with Ford China
tools: Figma · design system · physical HMI test bench
summary: Ford’s first-generation head unit was slow and drew constant complaints, while EV makers shipped new experiences with every update. I led the instrument-cluster design for Redwood 2.0 end to end - from UX strategy to the design system - and tested it on real hardware.
tags: ['Automotive HMI', '12.3-inch instrument cluster', 'Design system', 'Physical HMI test bench']
statement: "Redwood 2.0 is Ford’s next-generation in-car system, built as one HMI language with **Ford North America**. The new Mondeo was its lead programme and became the benchmark for Ford and Lincoln vehicle lines. I designed its 12.3-inch instrument cluster, from UX strategy to design system - dark & light theme."
info:
  - { label: 'Role', value: 'UI/UE design' }
  - { label: 'Client lead', value: 'Roxane Ma' }
  - { label: 'Outcome', value: 'New Ford Mondeo, launched 12.2025' }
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
  - - { src: /images/ford/03-mode-switch.jpg, alt: 'Mode switch: Classic mode, Auto mode with navigation and driver assistance, and the ADAS road views' }
  - - { src: /images/ford/04-wireframe.jpg, alt: 'Wireframe: basic info, function, widget and warning layers' }
    - { src: /images/ford/05-widgets.jpg, alt: 'Widgets, pop-ups and warnings' }
  - - { src: /video/ford-classic-gauge.mp4, poster: /images/ford/07-classic-gauge-still.jpg, alt: 'The Classic gauge before and after the test bench' }
  - - { src: /images/ford/06-light-dark.jpg, alt: 'Light mode and dark mode' }
---

## 01 · Where the old cluster fell short

A cluster is read in fractions of a second, at speed and in every light. Without a modular structure, the old cluster mixed information together and broke interactions apart. It could not give the brand a stronger presence or support faster, scenario-based decisions. We set three goals for the new one: smarter, lighter and more focused on driving.

## 02 · One place for everything

We organised the cluster in four layers. The emotion layer carries the background and theme. The function layer is the stage for whatever is active: navigation, driver assistance or off-road. Cards sit in the widget layer, and the basic-info layer holds the gauges, driver info and warnings. Each piece of information has one home, so the driver learns once where to look.

## 03 · A cluster that follows the drive

Drivers pick **Auto mode** or **Classic mode** once, in settings.

In Auto, the cluster rearranges itself as the driving scenario changes: the gauge sits in the middle on an open road, then moves aside when navigation starts or cruise control takes over. Only one view fits in the middle: off-road > driver assistance > navigation.

Classic keeps two round, mechanical-style dials, giving car lovers a familiar feel and a sense of speed.

## 04 · Challenge - on the test bench

We ran iterative user tests on a physical HMI test bench, checking interaction timing and visual and haptic feedback, and fed the results back to the developers. The bench also showed that the Classic gauge lacked depth and the feel of speed. Overnight, we worked out **two to three buildable alternatives**. Because the component system was well built, even a change this big only meant updating the library.

Light mode needed even stricter ergonomic checks: the gauges and text had to keep high contrast against the bright background.
