# Lab runbook: IP SLA failover in CML-Free

How to rebuild the lab shown in the video and reproduce the failover.

## 1. CML setup
1. CML needs about 8 GB of RAM; close heavy apps first.
2. VMware Workstation → **File > Open** → the CML-Free `.ova` → import.
3. Before the first boot, in the VM settings:
   - Processors: **4** (1 processor × 4 cores), with **Virtualize Intel VT-x/EPT or AMD-V/RVI** ticked.
   - Memory: **8192 MB**.
   - CD/DVD: the **refplat ISO**, "Connect at power on" ticked.
   - Network: NAT.
4. Boot and follow the console wizard (admin password, refplat ISO copy). It ends with a URL like `https://192.168.x.x`; open it in a browser.
5. The server is ready when **IOL** appears in the node list.

## 2. Topology
Import `cml_topology.yaml` (**Lab → Import**), or build it by hand:

| Node | Role in the video | Type | Links |
|---|---|---|---|
| BR | Radio site | IOL | e0/0 ↔ ISP1 e0/0 · e0/1 ↔ ISP2 e0/0 · e0/2 ↔ PC eth0 |
| ISP1 | Provider A | IOL | e0/1 ↔ HQ e0/0 |
| ISP2 | Provider B | IOL | e0/1 ↔ HQ e0/1 |
| HQ | Control center | IOL | Lo0 192.168.100.1 (not cabled) |
| PC | Radio-site computer | Alpine | config from `configs/PC_alpine.txt` |

Start all nodes. On each router run `enable`, `conf t`, then paste the matching file from `configs/`. Wait about 5 minutes for NTP to sync.

## 3. Checks before the failover
| Command (node) | Expected |
|---|---|
| `show ip sla summary` (BR) | Operation 1 return code **OK** |
| `show track 1` (BR) | State **Up** |
| `show ip route static` (BR) | `S* 0.0.0.0/0 [1/0] via 10.0.1.2` (Provider A) |
| `ping 192.168.100.1` (PC) | Replies |
| `show ip sla configuration 99` on a bare `icmp-echo` operation (BR) | Defaults: frequency 60 s, timeout 5000 ms, threshold 5000 ms |

## 4. The key configuration (BR)
```
ip sla 1
 icmp-echo 10.1.1.2 source-interface Ethernet0/0
 frequency 5
 timeout 1000
 threshold 500
ip sla schedule 1 life forever start-time now
!
track 1 ip sla 1 reachability
 delay down 5 up 15
!
ip route 10.1.1.2 255.255.255.255 10.0.1.2     ! keeps the probe on Provider A
ip route 0.0.0.0 0.0.0.0 10.0.1.2 track 1      ! primary, via Provider A, only while track 1 is Up
ip route 0.0.0.0 0.0.0.0 10.0.2.2 250          ! floating backup, via Provider B
```
`configs/BR.txt` also contains an optional `udp-jitter` operation (`ip sla 2`) with a jitter threshold alert.

## 5. Failover
1. On the PC: `ping 192.168.100.1` (leave it running).
2. On BR: `show interfaces e0/0 | include line protocol` → **up/up**.
3. In CML, click the ISP1–HQ link → link conditioning → **Loss 100 %** → enable. (Alternative: `shutdown` on ISP1 e0/1.)
4. BR logs `%TRACK-6-STATE: 1 ip sla 1 reachability Up -> Down`.
5. `show ip route static` → the default route is now via 10.0.2.2 (Provider B).
6. Count the missing `icmp_seq` numbers in the PC's ping: that's the outage. Our runs measured 12 to 14 s.
7. `show interfaces e0/0 | include line protocol` → **still up/up**.

## 6. Recovery
Disable the loss (or `no shutdown`). The track waits **15 s** (`delay up 15`) before coming back Up, then the default route returns to Provider A.

## Optional: jitter alert (ip sla 2)
Set link conditioning on ISP1–HQ to latency 80 ms and jitter 60 ms. After two probes in a row over 30 ms, BR logs `%RTT-3-IPSLATHRESHOLD: IP SLAs(2): Threshold exceeded for jitterAvg`. Latency and jitter apply in each direction.
