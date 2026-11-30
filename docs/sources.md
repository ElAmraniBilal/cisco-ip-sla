# Sources

## The November 13, 2026 outage (hook)
- The Hill, Nov 16, 2026: "What to know about the Arkansas router that led to the FAA groundings"
- CNBC, Nov 18, 2026: "Investigators make progress in hunt for cause of FAA ground stop"
- CNN, Nov 24, 2026: "FAA probe zeroes in on culprit of nationwide ground stop"

The hook describes the outage as these reports did when they came out. The official investigation may add or change details.

## Cisco IP SLA and object tracking
- Cisco IP SLAs Configuration Guide, ICMP Echo: https://cisco.com/en/US/docs/ios-xml/ios/ipsla/configuration/15-2s/sla_icmp_echo.html
- Cisco IP SLAs Configuration Guide, UDP Jitter: https://www.cisco.com/en/US/docs/ios-xml/ios/ipsla/configuration/15-2s/sla_udp_jitter.html
- Cisco IOS Enhanced Object Tracking configuration guide (`track … ip sla`, `delay down/up`, tracked static routes)
- Cisco Modeling Labs Free: https://developer.cisco.com/docs/modeling-labs/cml-free/
- CML link conditioning: https://developer.cisco.com/docs/modeling-labs/link-conditioning/

## Checked on our own routers (CML-Free, IOL images)
| Claim in the video | How it was checked |
|---|---|
| ICMP echo defaults: frequency 60 s (timeout 5000 ms, threshold 5000 ms) | `show ip sla configuration` on a bare `icmp-echo` operation |
| Operation types available (icmp-echo, udp-jitter, tcp-connect, http, dns, …) | `ip sla 99` then `?` |
| The test runs every 5 s in our lab; track 1 goes down 5 s after the timeout and waits 15 s before coming back up | `lab/configs/BR.txt` (`frequency 5`, `delay down 5 up 15`), `show track 1` |
| The PC's ping went silent for about 13 s during failover | missing `icmp_seq` numbers in the PC's ping: 12–14 s over 3 runs |
| The interface stays up/up while the provider drops every packet | `show interfaces e0/0 \| include line protocol` on BR during the failover |

## Wording rules followed
- "The same idea as SD-WAN": Cisco SD-WAN path selection uses BFD probes, not IP SLA.
- Defaults are only quoted when they were read on our own routers.

## Quote
- Leslie Lamport, email "distribution", 28 May 1987: https://lamport.azurewebsites.net/pubs/distributed-system.txt

## Fonts (in `remotion-epigraph/public/fonts/`, license texts next to them)
Inter, JetBrains Mono and CMU Serif, all under the SIL Open Font License 1.1.

## Music
The music in the published video is not part of this repository.
