# s5 · IP SLA in action: narration script

Each beat is one paragraph of narration, with the time it starts in the scene and what is on screen.

## IP SLA in action  (104 s)

**C1** · 0.6 s
> Now let's watch IP SLA in action. Here's a radio site connected to its control center through two providers: Provider A, the main path, and Provider B, the backup.

*On screen: "IP SLA in action" is written. RADIO-SITE (Ping) and CENTER appear, then the PROVIDER-A path (green) and the PROVIDER-B path (purple, dashed).*

**C2** · 17.0 s
> Every five seconds, the radio site's router sends a test through Provider A, and track 1 follows the result.

*On screen: Cyan probes go through Provider A and back ("test · every 5 s"); the "track 1 · UP" badge appears.*

**C3** · 28.2 s
> The main route depends on that track. The backup route waits with a lower priority, so it's only used if the main one disappears.

*On screen: The routing table appears: default via Provider A [track 1] ● in use, default via Provider B [AD 250] standby; white user traffic flows on Provider A.*

**C4** · 40.9 s
> Now, Provider A starts failing. The cable is fine, and the interface is still up, but the test packets stop coming back.

*On screen: PROVIDER-A flickers red, its link turns red; "Ethernet0/0 · up ✓" stays green; probes and traffic die at Provider A.*

**C5** · 53.6 s
> The test times out. After a short delay, track 1 goes down, the main route is removed, and traffic switches to Provider B, automatically.

*On screen: A 5-second ring counts down, track 1 turns DOWN, the main route is struck out, and traffic moves to Provider B.*

**C6** · 68.2 s
> Nobody touched a thing. The network fixed itself, in seconds.

*On screen: The mascot smiles; traffic keeps flowing on Provider B.*

**C7** · 75.8 s
> When Provider A recovers, the tests succeed again. Track 1 waits fifteen seconds to make sure it's stable, then comes back up, and traffic returns to the main path.

*On screen: Provider A turns green again; a 15-second ring counts down; track 1 comes back UP; the route and traffic return to Provider A.*

**C8** · 92.4 s
> That's the real power of IP SLA: the network doesn't just notice a problem. It reacts on its own.

*On screen: Three words appear: measure → decide → react.*

---

## Full narration

> Now let's watch IP SLA in action. Here's a radio site connected to its control center through two providers: Provider A, the main path, and Provider B, the backup. Every five seconds, the radio site's router sends a test through Provider A, and track 1 follows the result. The main route depends on that track. The backup route waits with a lower priority, so it's only used if the main one disappears. Now, Provider A starts failing. The cable is fine, and the interface is still up, but the test packets stop coming back. The test times out. After a short delay, track 1 goes down, the main route is removed, and traffic switches to Provider B, automatically. Nobody touched a thing. The network fixed itself, in seconds. When Provider A recovers, the tests succeed again. Track 1 waits fifteen seconds to make sure it's stable, then comes back up, and traffic returns to the main path. That's the real power of IP SLA: the network doesn't just notice a problem. It reacts on its own.
