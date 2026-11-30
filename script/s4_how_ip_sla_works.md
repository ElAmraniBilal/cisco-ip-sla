# s4 · How IP SLA works: narration script

Each beat is one paragraph of narration, with the time it starts in the scene and what is on screen.

## How IP SLA works  (131 s)

**A1** · 0.6 s
> Let's look at how it works.

*On screen: "How IP SLA works" is written in the centre.*

**A2** · 4.5 s
> Every IP SLA test has three parts. A source: the router that sends the test. A target: the address it tests. And an operation: the type of test, and how often it runs.

*On screen: The radio site's router (the Ping mascot) sends probes to a target. SOURCE, TARGET, then the OPERATION card (type: icmp-echo, every 5 seconds) appear as each is named.*

**A3** · 21.9 s
> There are many types of operations. ICMP echo is a simple ping. UDP jitter imitates a voice call. And others test TCP connections, web pages, or DNS answers.

*On screen: Five operation cards: icmp-echo (simple ping), udp-jitter (voice call), tcp-connect, http, dns; each lights up as you name it.*

**A4** · 38.5 s
> From these tests, the router measures three main things. Round-trip time: how long a packet takes to go and come back. Jitter: how much that time changes from one packet to the next. And packet loss: how many never come back. For voice tests, it can even estimate call quality, as a score from one to five.

*On screen: Ten probes as bars (round-trip time), dashed gold steps between bars (jitter), two red crosses (loss), then the call-quality scale 1 to 5 (MOS).*

**A6** · 67.2 s
> You also decide how often the test runs, how long to wait for an answer, and what counts as too slow. By default, an ICMP echo test runs every sixty seconds. In our lab, it runs every five.

*On screen: Three cards: frequency (clock: default 60 s, then 5 s in our lab), timeout 1000 ms, threshold 500 ms.*

**A7** · 85.6 s
> When a result crosses the line, IP SLA can react. It can write a log message, send an alert to a monitoring system, or update a track object, which lets the router change its own routes.

*On screen: A Timeout result branches to Log message (syslog), Alert (SNMP trap) and Track object (track 1), then "the router changes its routes".*

**A9** · 103.2 s
> And all of this takes just a few lines. First, define the test: what to ping, from which interface, and how often. Then, schedule it to run forever. Finally, a track follows the result.

*On screen: The real configuration from our lab is typed under RADIO-SITE(config)#; each block is highlighted with its note (define the test · run it forever · follow the result).*

**A10** · 122.3 s
> To check the results, you just type: show ip sla statistics.

*On screen: "RADIO-SITE# show ip sla statistics" is typed.*

---

## Full narration

> Let's look at how it works. Every IP SLA test has three parts. A source: the router that sends the test. A target: the address it tests. And an operation: the type of test, and how often it runs. There are many types of operations. ICMP echo is a simple ping. UDP jitter imitates a voice call. And others test TCP connections, web pages, or DNS answers. From these tests, the router measures three main things. Round-trip time: how long a packet takes to go and come back. Jitter: how much that time changes from one packet to the next. And packet loss: how many never come back. For voice tests, it can even estimate call quality, as a score from one to five. You also decide how often the test runs, how long to wait for an answer, and what counts as too slow. By default, an ICMP echo test runs every sixty seconds. In our lab, it runs every five. When a result crosses the line, IP SLA can react. It can write a log message, send an alert to a monitoring system, or update a track object, which lets the router change its own routes. And all of this takes just a few lines. First, define the test: what to ping, from which interface, and how often. Then, schedule it to run forever. Finally, a track follows the result. To check the results, you just type: show ip sla statistics.
