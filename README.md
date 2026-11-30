# Cisco IP SLA: when the network looks fine, but isn't

A 10-minute narrated video on **Cisco IP SLA**, made for the *Réseaux informatiques* module at **ENSAM Casablanca** (Pr. Ayoub Bahnasse), backed by a real lab in Cisco Modeling Labs.

**▶ Watch the video:** [download it from the latest release](../../releases/latest).

## The story
On November 13, 2026, a router at a radio site in Arkansas started flooding the network. No cable was cut and the links still looked *up*, but air traffic controllers and pilots couldn't hear each other, and the FAA stopped every departure in the country.

How do you catch a network that looks fine, but isn't? The video answers with IP SLA:

| # | Part | What it covers |
|---|---|---|
| 0 | Epigraph | Leslie Lamport on distributed systems |
| 1 | Who am I | introduction |
| 2 | Hook | the November 13 FAA ground stop |
| 3 | What is IP SLA | active, synthetic tests built into Cisco IOS: "up" is not "delivering" |
| 4 | How it works | source / target / operation, ICMP echo vs UDP jitter, RTT / jitter / loss, MOS, frequency / timeout / threshold, reactions, the config |
| 5 | IP SLA in action | animated failover: IP SLA → track → floating static route |
| 6 | Lab | the same failover, reconstructed from our run on Cisco IOL routers in CML |
| 7 | Why adopt it, and its limits | catch problems first, prove the SLA, self-healing; Cisco-only, extra load, synthetic traffic, protect the responder |
| 8 | Conclusion | "IP SLA is how a network stops trusting appearances, and starts measuring." |

## The lab
Four Cisco IOL routers and one Alpine Linux host in **CML-Free**:

![The lab topology in Cisco Modeling Labs](lab/cml_topology.png)

```
               ┌── PROVIDER A (ISP1) ──┐
PC ── RADIO SITE (BR)                 CONTROL CENTER (HQ)
               └── PROVIDER B (ISP2) ──┘
```

- `BR` pings `HQ` through Provider A every 5 s (`ip sla 1`, icmp-echo).
- `track 1 ip sla 1 reachability` with `delay down 5 up 15`.
- The default route through Provider A is tied to track 1; a floating static route through Provider B (higher administrative distance) takes over when the track goes down.
- Provider A's link is set to drop every packet with CML link conditioning: the interface stays **up/up**, the probe times out, and traffic moves to Provider B in about 13 s with nobody touching anything.

Files: [`lab/cml_topology.yaml`](lab/cml_topology.yaml) (import into CML), [`lab/configs/`](lab/configs/), and the step-by-step [`lab/demo_runbook.md`](lab/demo_runbook.md). The configs use the lab's hostnames: `BR` = radio site, `HQ` = control center, `ISP1` / `ISP2` = Provider A / B.

## Repository
| Folder | Contents |
|---|---|
| [`script/`](script/) | narration script of each part, beat by beat, with what is on screen |
| [`lab/`](lab/) | CML topology, router configs, demo runbook |
| [`animations/`](animations/) | the animation of each scene (s1–s8), self-contained HTML/JS: open in a browser |
| [`remotion-epigraph/`](remotion-epigraph/) | the epigraph, built with [Remotion](https://www.remotion.dev/) (React) |
| [`tools/`](tools/) | small Python helpers: loudness meter, audio alignment, contact sheets |
| [`docs/`](docs/) | the [sources](docs/sources.md) behind every claim |

### Render the epigraph
```bash
cd remotion-epigraph
npm install
npm run studio          # live preview
npm run render          # out/epigraph.mp4
```

## Tools used
Cisco Modeling Labs Free (IOL), Remotion, HTML/CSS/JS, Audacity, OBS Studio, Clipchamp, Python (PyAV, NumPy, SciPy).

## Author
**Bilal El Amrani**, Cybersecurity and Cloud Computing, ENSAM Casablanca.
