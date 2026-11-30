# s6 · In our lab (reconstruction): narration script

Each beat is one paragraph of narration, with the time it starts in the scene and what is on screen.

## In our lab (reconstruction)  (93 s)

**K1** · 0.6 s
> Now let's see the same scenario on Cisco routers, in our lab. A radio site, a control center, and two providers between them.

*On screen: "In our lab" is written; the tag "Reconstruction · based on our CML lab" stays in the top-right corner. The topology appears: RADIO-GW, RADIO-SITE, PROVIDER-A, PROVIDER-B, CENTER.*

**K2** · 13.4 s
> On the radio site's router, the IP SLA test pings the control center through Provider A, every five seconds. Right now, the result is OK, track 1 is up, and the default route goes through Provider A.

*On screen: The RADIO-SITE console shows the IP SLA configuration (frequency 5 highlighted), then: return code OK · track 1 Up · default route via 10.0.1.2 (Provider A). Probes move on the topology.*

**K3** · 32.6 s
> Meanwhile, a computer at the radio site keeps pinging the control center.

*On screen: The RADIO-GW window pings 192.168.100.1 (one reply per second, 3–9 ms).*

**K4** · 41.5 s
> Now, Provider A starts dropping every packet. But look: the router's interface is still up. Just like on November 13th, the network looks fine, but nothing gets through.

*On screen: CML link conditioning: Loss 100 % on PROVIDER-A ↔ CENTER; the link turns red. The console shows "Ethernet0/0 is up, line protocol is up". The ping stops ("… no replies …").*

**K5** · 58.8 s
> IP SLA notices. The test times out, and five seconds later, track 1 goes down. The default route now points to Provider B.

*On screen: Return code: Timeout · a 5 s ring · %TRACK-6-STATE … Up -> Down · default route via 10.0.2.2 (Provider B); traffic moves to Provider B.*

**K6** · 71.6 s
> The ping went silent for about thirteen seconds, then carried on by itself.

*On screen: The ping resumes at seq=54: "13 replies missing (seq 41–53)".*

**K7** · 80.4 s
> When Provider A recovers, the track waits fifteen seconds, comes back up, and traffic returns to the main path.

*On screen: Loss back to 0 % · a 15 s ring · %TRACK-6-STATE … Down -> Up · default via 10.0.1.2 (Provider A again); traffic returns.*

---

## Full narration

> Now let's see the same scenario on Cisco routers, in our lab. A radio site, a control center, and two providers between them. On the radio site's router, the IP SLA test pings the control center through Provider A, every five seconds. Right now, the result is OK, track 1 is up, and the default route goes through Provider A. Meanwhile, a computer at the radio site keeps pinging the control center. Now, Provider A starts dropping every packet. But look: the router's interface is still up. Just like on November 13th, the network looks fine, but nothing gets through. IP SLA notices. The test times out, and five seconds later, track 1 goes down. The default route now points to Provider B. The ping went silent for about thirteen seconds, then carried on by itself. When Provider A recovers, the track waits fifteen seconds, comes back up, and traffic returns to the main path.
