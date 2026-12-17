来源：https://en.wikipedia.org/wiki/USB4（抓取于 2026-12-17，上海时间）

Page image: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Certified_USB4_40Gbps_Logo.svg/1280px-Certified_USB4_40Gbps_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail

USB4

USB4

| | |
| --- | --- |
| Type | USB |
| Production history | |
| Designer | USB Promoter Group |
| Designed | 29 August 2019; 7 years ago |
| Superseded | USB 3.2 |
| General specifications | |
| Daisy chain | No |
| Audio signal | DisplayPort |
| Video signal | DisplayPort |
| Pins | 24 |
| Connector | USB-C |
| Electrical | |
| Max. voltage | 48 V (PD 3.1) |
| Max. current | 5 A (PD) |
| Data | |
| Data signal | USB or PCIe |
| Bitrate | 20 Gbit/s 40 Gbit/s 80 Gbit/s 120/40 Gbit/s asymmetric |

USB 40Gbps, 100 W cable

Universal Serial Bus 4 (USB4), sometimes erroneously referred to as USB 4.0, is the most recent technical specification of the USB (Universal Serial Bus) data communication standard. The USB Implementers Forum announced USB4 in 2019.

USB4 enables multiple devices to dynamically share a single high-speed data link. USB4 defines signaling rates of 20 Gbit/s, 40 Gbit/s and 80 Gbit/s.<sup>[1]</sup><sup>[2]</sup> USB4 is only defined for USB-C connectors, and its Type-C specification<sup>[3]</sup> regulates the connector, cables, and basic power delivery features across all uses of USB-C cables, enhanced<sup>[4]</sup> with the USB Power Delivery specification.<sup>[5]</sup>

The USB4 standard mandates "functionality backward compatibility" to USB 3. x and dedicated backward compatibility with USB 2.0.<sup>[6]</sup> The dynamic sharing of bandwidth of a USB4 connection is achieved by encapsulating multiple virtual connections ("tunnels") of other protocols, such as USB 3. x, HDMI, DisplayPort and PCI Express.

USB4 is based on the Thunderbolt 3 protocol. However, it is different enough that backward compatibility to Thunderbolt 3 is optional for many device types.<sup>[7]</sup>

## History

Prior to USB4, Thunderbolt provided a way to dynamically share bandwidth between multiple DisplayPort and PCIe connections over a single cable. Thunderbolt originally used the Mini DisplayPort connector and was only backward compatible to DisplayPort connections and did not support power transfer.

The introduction of the USB Type-C connector in 2014 provided a connector that could support USB data connectivity and power transfer as well as DP connections. It also allowed the static sharing of bandwidth between DP and USB connections over the same cable.

Thunderbolt 3 switched over to using the new Type-C connector and also added backward compatibility for USB connections and power transfer features.

### USB4 Version 1.0 

USB 40Gbps port logo

USB4 was announced in March 2019 by the USB Promoter Group.<sup>[8]</sup><sup>[9]</sup> The version 1.0 of the USB4 specification, released 29 August 2019, is titled "Universal Serial Bus 4 (USB4™)". Several news reports before the release of that version sometimes use the wrong terminology "USB 4.0" and "USB 4".<sup>[10]</sup><sup>[11]</sup>

In the announcement press release, the USB Promoter Group mentions that USB4 is "based on the Thunderbolt™ protocol specification recently contributed by Intel Corporation".<sup>[12]</sup> Goals stated in the USB4 specification are increasing bandwidth, helping to converge the USB-C connector ecosystem, and "minimize end-user confusion". Some of the key areas to achieve this are using a single USB-C connector type, to offer display and data transfer features, while retaining "compatibility with existing and Thunderbolt products".<sup>[13]</sup>

Version 1.0 defined 20 Gbit/s and 40 Gbit/s connections, the required support of USB 2.0 and USB 3. x connections at up to 10 Gbit/s with support for tunneling connections according to the PCIe 4.0, USB 3.2, and DisplayPort 1.4a specifications. Optional backward compatibility to Thunderbolt 3 as well as Host-to-Host networking were also defined. Compared to Thunderbolt 3, USB4 changed the raw bit rates slightly to bring them in line with other USB specifications, where the nominal bit rate matches the raw bit rate. USB4 also added support for USB3 tunnels and use of the USB2 wires for improved backward compatibility with previous USB standards and to allow for simpler USB4 devices without support for PCIe. USB4 also added support for hub topologies compared to Thunderbolt's previous restriction to daisy-chaining topology.

In July 2020 Intel announced Thunderbolt 4 as an implementation of USB4 40 Gbit/s with additional requirements, such as mandatory backward compatibility to Thunderbolt 3 and requirement for smaller notebooks to support being charged over Thunderbolt 4 ports.<sup>[14]</sup> Publications such as AnandTech described Thunderbolt 4 as a "superset of TB3 and USB4" and "able to accept TB4, TB3, USB4, and USB 3/2/1 connections". Intel itself describes Thunderbolt 4 as "delivering increased minimum performance requirements, expanded capabilities and USB4 specification compliance" and as building "on the innovation of Thunderbolt 3".<sup>[15]</sup>

### USB4 Version 2.0 

USB 80Gbps port logo

On 18 October 2022 the USB Promoter Group released the USB4 Version 2.0 specification.<sup>[16]</sup><sup>[2]</sup>

It added a new transmission speed that allows 80 Gbit/s symmetric connections or asymmetric connections supporting 120 Gbit/s in one direction and 40 Gbit/s in the other. The new PAM 3 encoding scheme enables this over existing, passive USB 40Gbps cables. Active cables are not forward compatible in the same way, instead a new speed grade of active cables was added. It also upgraded the support of DP tunnels to DP 2.1, allowing the tunneling of DP connections with up to 80 Gbit/s (UHBR20). It also added a replacement of the previous tunneling of classic USB 3.2 connection speeds with "USB3 Gen T tunneling", which can exceed 20 Gbit/s and also removed PCIe overhead limitations.

Around the release of the new USB4 2.0 specification, USB-IF also mandated new logos and marketing names to simplify representing the maximum supported bit rates and wattages to consumers.<sup>[17]</sup>

In September 2023, Intel announced the launch of Thunderbolt 5 as an implementation of USB4, using the new abilities of 80 Gbit/s connections and updated DP support<sup>[18]</sup> Intel's own press release describes it as "built on industry standards – including USB4 V2".<sup>[19]</sup>

## Functionality of USB4 ports

| | This section may be too technical for most readers to understand. Please help improve it to make it understandable to non-experts, without removing the technical details. (November 2024) (Learn how and when to remove this message) |
| --- | --- |

USB4 ports offer multiple different connection types. Some of them can coexist and work independently or in parallel with each other. This is further complicated, by USB4 connections themselves only being a container for other connections. Some connection standards are possible, both directly from the port as well as a contained within a USB4 connection. It is even possible for the functionality provided natively and within a USB4 connection to differ.

This section describes the possible non-USB4 connections, that mostly exist for backwards compatibility. For the USB4 connection and its contents refer to § USB4 protocol.

The USB4 specification speaks of downstream facing ports (DFP) and upstream facing ports (UFP) rather than host and peripheral ports. Downstream facing ports includes host ports as well as any "outputs" of a USB4 hub, while upstream facing ports include anything that is connectable to a downstream facing port, like the ports of peripherals or the "input" port of a USB4 hub.<sup>[20]</sup>

Any USB4 DFP port is required to also implement USB 2.0, USB 3.2 and DP Alternative Mode support, each according to their own specifications. As such, a USB4 DFP is backward compatible to all previous USB standards and DP output.<sup>[21]</sup>

### USB 2.0 DFP features

USB 2.0 defines 3 different bit rates (Low-, Full-, High-Speed), all are required to be supported.<sup>[22]</sup> USB 2.0 abilities use separate wires and pins on the Type-C connector that are not used by USB 3.2 or USB4 or most other Alt modes.

### USB 3. x DFP features

USB 3.2, the current version, defines 3 different bit rates 5 Gbit/s, 10 Gbit/s and 20 Gbit/s. While the USB 3.2 specification<sup>[23]</sup> has been referenced by USB4 from the start, only the two lower speeds (5 Gbit/s, 10 Gbit/s) are mandatory for USB4 DFPs to support. As with any previous USB 3. x DFP, the USB 2.0 connection remains available in parallel to it.

### DP Alt Mode DFP features

The USB4 specifications make no reference to a minimum speed or features for its DP Alternative Mode functionality, but Thunderbolt 3 does. In practice, Intel's family of TB 3 controllers requires at least DisplayPort 1.2 at HBR2 speeds to support 4K60 output, but is also available with up to HBR3 speeds according to the DisplayPort 1.4a specification.<sup>[24]</sup> DP Alt Mode can always coexist with USB 2.0 connections. And it can be used in a halved mode, where half of the other high speed wires remain available for 5 or 10 Gbit/s USB 3. x connections.

### Thunderbolt 3 Alt Mode DFP/UFP features

While a very common feature, it is optional for most USB4 ports to support the TB3 connections (at 20 or 40 Gbit/s). While those TB3 connections are technically an Alt Mode, similar to DP Alt mode, the principles of it are closest to USB4 connections. See Thunderbolt 3 Compatibility for more details. It is possible for USB4 devices to support TB3 connections (to other USB4 devices or to TB3 peripherals), but not support being recognized by TB3 hosts.

### Power transfer features for DFP

The USB4 specification makes no explicit demands on power output. It outsources all requirements in terms of power to the Type-C<sup>[25]</sup> specification that underpins all USB, DP and other standards that use the USB-C connector. This requires a USB4 DFP to supply at least 7.5W Type-C current. No power consumption features (e.g., charging of a notebook) are required, but can be supported following the USB PD specification,<sup>[5]</sup> as well as supplying considerably more power. The USB PD protocol must always have support for exchanging data according to the protocol. This is separate from any functionality of PD to negotiate actual power delivery other than 5V or >15W.

### USB4 hubs & docks

USB4 hubs and docks are defined as their own category of USB4 devices that include further requirements. For example, a USB4 hub must also serve as a classic USB 3.2 hub with DP Alternative Mode passthrough with hosts that do not support USB4 connections. They are required to support Thunderbolt 3 connections. See USB4 capabilities by device type for more details.

## USB4 protocol

Every USB4 port must support the USB4 protocol, which is a distinct standard to establish USB4 links between USB4 devices that exists in parallel to previous USB protocols. Unlike USB 2.0 and USB 3. x, it does not provide a way to transfer data directly, it is rather a mere vessel that can contain multiple virtual connections ("tunnels").

Other specifications are referenced to define the contents and internal functionality of a tunnel. USB4 defines the following tunnel types:

- USB3 connections
- DisplayPort connections
- PCIe connections
- Ethernet/network connections according to the included USB4Net and Inter-Domain specifications<sup>[26]</sup>

### General principles of USB4

USB4 forms a tree-like topology of USB4 routers, where each USB4 device includes a USB4 router to participate in this network. This topology is also called a domain in the standard. A tunnel can be end-to-end, where the route through the entire network of routers is preconfigured. But tunnels can also be single-hop, where it exists only for a single USB4 link (i.e., between 2 routers). In this case, the tunnel will be "unpacked" by the recipient and will use some other means specific to the tunnel type to identify where data needs to be sent next. If the next hop is another USB4 router, data will be ingested again into the next single-hop tunnel until it exits the USB4 network.<sup>[27]</sup>

Accordingly, single-hop tunnels require specific support in each USB4 router, just to support passing them through to further USB4 routers. However, end-to-end tunnels require support of a USB4 router only when the data is ingested into the tunnel and at the target, to the point where the tunnel ends.

Tunnels are simplex / directional and only support sending data from a source to a target. In practice they are often combined with a tunnel in the reverse direction to achieve bidirectional communication.

Note: USB 2.0 is not part of any tunnel. That functionality is provided by maintaining a physically and logically separate USB 2.0 connection in parallel to a USB4 connection over the dedicated wires, just as it was handled with USB 3. x and its backward compatibility to USB 2.0.

#### Protocol input/output adapters

A Protocol Input Adapter will ingest a connection according to whatever protocol it is based on and convert the contents into a USB4 tunnel. Protocol Output Adapters do the reverse. They extract a tunnel from the USB4 network and if needed recreate a regular connection from the tunnel contents.

The conversion into a tunnel typically entails removing any Phy/Electrical layer and encoding of the underlying connection standard and potentially losslessly compresses the contents; for example, by leaving out empty filler data. A USB4 tunnel itself is virtual and doesn't need to conform to any fixed bandwidth or other limitations that stem from the Phy/Electrical layer of the underlying connection standard. But since most tunnel types will eventually be converted back to a regular, physical connection again, most of those physical limitations, like max. bandwidth, are still likely to apply in the end.

### USB3 Gen X tunneling

This is a single-hop tunnel that essentially can transport any Enhanced SuperSpeed connection according to the USB 3.2 specification. USB3 Gen X follows the Enhanced SuperSpeed Hub topology, where every USB4 router with more than one USB3 endpoint must include a USB3 hub as well. It is the default way USB3 connections through USB4 are made. Supporting it at 10 Gbit/s is mandatory on every USB4 DFP. The minimum supported speed for the USB3 connection being tunneled is 10 Gbit/s as every USB4 device already has to support this speed and USB3 hubs handle converting this to 5 Gbit/s devices that may be connected.

This means that a USB4 hub will share a single upstream USB3 connection and distribute its bandwidth across all its downstream facing ports that make use of USB3 connections.

### USB3 Gen T tunneling

This is an optional alternative to USB3 Gen X tunneling that was introduced in USB4 Version 2.0. It is an end-to-end variant of USB3 Gen X tunnel.

Through this, it eschews the need for USB3 hubs in every USB4 router that can and will limit the throughput. It allows multiple separate USB3 Gen T tunnels even over shared links. Since it is an end-to-end tunnel, every USB4 hub will support passing it through. USB3 Gen T is intended as exclusively virtual, there exists no physical equivalent for it. Thus, it can only be used inside of a USB4 controller. This allows it to leave the limitations to 10 or 20 Gbit/s connections of USB 3.2 behind, while reusing most of the other parts of the Enhanced SuperSpeed protocol.<sup>[28]</sup>

No known USB4 controller implements support for Gen T tunneling to date (August 2024).

### DP tunneling

DisplayPort is also tunneled as end-to-end connection. There can be multiple independent DP tunnels, but each will be delivered to a single protocol output adapter (at which point DisplayPort MST might be used to further split each connection).

USB4 Version 1.0 only defines how to tunnel DP connections according to the DisplayPort 1.4a specification (up to HBR3 speeds). USB4 Version 2.0 updates this support to the full DisplayPort 2.1 specification (up to UHBR20 speeds). Notably, the USB4 specification explicitly carves out needing to support the UHBR13.5 DP speed, even if UHBR20 is supported. The DP specification is not public. It is unknown if it makes similar carve-outs.

DP tunneling has great understanding of the contents of DP connections, and will efficiently skip/transmit any filler data, reducing the actually utilized bandwidth of a DP tunnel. But since DP connections have real-time requirements, bandwidth must be reserved for them. USB4 mandates that in absence of any other information, the maximum possible bandwidth for the particular DP connection (DP lanes and speed) must be reserved. This reservation only applies to other real-time tunnels though. Reserved, but unused bandwidth can be used by non-real-time tunnels such as PCIe or USB3, but the reservation may still block other DP tunnels from being established.<sup>[29]</sup>

### PCIe tunneling

Similar to USB3 Gen X tunneling, PCIe tunneling uses single-hop tunnels, requiring PCIe switches in every USB4 router that supports PCIe tunneling. USB4 has, from the start, referenced the PCI Express Specification Revision 4 and with USB4 Version 2.0 added references to PCI Express Specification Revision 5.0.

PCIe tunneling has had a significant limitation in USB4 Version 1.0 and also Thunderbolt 3: PCIe has a variable Maximum Payload Size, which applies end-to-end to a transmission. If any one component or PCIe Switch has a limited MPS, all packets passing through must be limited accordingly. Because USB4 uses a payload of up to 256 Byte per USB4 packet and a PCIe tunnel packet contains further PCIe headers and meta data, the MPS for PCIe tunnels was limited to 128 Byte. This limitation can reduce the efficiency of the PCIe connection greatly for all devices and systems that would otherwise support 256 Byte or even larger MPS.

USB4 Version 2.0 removes this bottleneck (mandatory for all implementers), by defining how a larger PCIe packet can be split across multiple USB4 packets. Support for this new feature requires every USB4 component / controller involved in the PCIe tunnel to implement USB4 Version 2.0.<sup>[30]</sup>

### Inter-Domain tunneling

"Inter-Domain" refers to situations that connect multiple USB4 domains (= hosts) together and is the basis for any host-to-host networking.

Identifying and setting up Inter-Domain connections works differently as each host can only directly manage their own domain with attached peripherals like USB4 hubs, but not another host. A USB4 link between two different domains is specifically an Inter-Domain link that may not support the same speeds and lane-distribution as normal links.

Tunnelless Inter-Domain packets are used to coordinate with other hosts. These can be used to query information about the them, like host names, supported features and to negotiate the USB4 link between domains and any host-to-host communication.

The Inter-Domain support is modular and extensible, allowing each host's software to support multiple and custom Inter-Domain Services. These services may then define what tunnels to setup and what data those tunnels may contain.

On the hardware level a USB4 host controller provides a host interface adapter, which may be setup with multiple send and receive buffers in the hosts memory, each paired to a specific tunnel to send or receive data. These "mailbox" communication building blocks can be used to realize different host-to-host communication schemes entirely in software.

The USB4 standard currently includes only USB4Net as the standardized way for P2P networking and essentially identical to what Intel's older Thunderbolt marketing called "Thunderbolt Networking".

#### USB4Net

USB4Net emulates a P2P Ethernet connection between two compatible hosts. It defines how to generate a MAC and IP addresses and how to transmit ethernet packets on top of the plain Inter-Domain tunnels.<sup>[31]</sup> For each P2P connection, each host will generate a separate virtual network adapter. This allows operating systems to reuse their existing networking stack and allows any application that supports ethernet or IP networking to work with it.

For maximum compatibility with all layers of ethernet networking, this includes generating complete ethernet frames, including all the metadata like a target MAC address, even though it is strictly a P2P connection where the only target for the packet is predefined and can only be the host on the other side of the P2P connection.

#### Alternative host-to-host networking

As the USB4Net implementation has been shown to include large overheads stemming from its emulation of full ethernet connections<sup>[32]</sup>, there are multiple projects to substitute it with more efficient RDMA alternatives.

Apple introduced its own RDMA implementation for its TB5 hosts<sup>[33]</sup>, Microsoft has announced working on RDMA support integrated into their USB4 drivers<sup>[32]</sup>. Multiple projects for linux exist as well.<sup>[34]</sup><sup>[35]</sup>

## USB4 signaling modes

Signaling refers to the lowest layer of the OSI Model, also called physical layer or phy. USB4 connections can be expressed with consumer facing names that are also the basis for the official logos used on packaging and products. These are the USB 20Gbps, USB 40Gbps, USB 80Gbps labels and they do not explicitly indicate how the connection is achieved on the physical layer.

There are also more technical names based on the implementation and use of the USB-C cables. These usually consist of a speed per wire-pair expressed as Gen 1/2/3/4 (5 Gbit/s, 10 Gbit/s, 20 Gbit/s, 40 Gbit/s respectively) and some further information on how many wire-pairs are used in which combination.

USB commonly defines a "Lane" as a (bidirectional) connection, which for all recent transmission modes consists of one sending and one receiving wire-pair. The "Gen AxB" notation refers to B Lanes of operation mode A. Since Gen 4 modes also introduced asymmetric connections with uneven numbers of wire-pairs dedicated to sending and receiving, the Lane-notation is no longer applicable.

The USB 3. x family has had the same technical notation retroactively added in the USB 3.1 and USB 3.2 specification versions. Though this shows common principles and the same generations refer to the same nominal speeds, "Gen A" does not have the same exact meaning in both USB 3. x and USB4 specifications. The overlap in naming mainly becomes relevant for cables as shown in Cable Compatibility, which is regulated by the Type-C specification shared across all users of Type-C connector.

Comparison of signaling modes

| USB standard | Signaling mode name<sup>[a]</sup> | Introduced in | Encoding | Wire-pairs sending+receiving | Signalling bit rate (Gbit/s) | | Raw data rate<sup>[b]</sup> (Gbit/s) | USB-IF current marketing name<sup>[36]</sup> | Logo<sup>[36]</sup> |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | per wire-pair | total (per direction) | | | |
| USB 2.0 | High-Speed | USB 2.0 | NRZI with bit stuffing | 1 (shared) | 0.480 (half-duplex) | 0.480 (half-duplex) | ? | Hi-Speed USB | |
| USB 3.2 | Gen 1×1 | USB 3.0 | 8b/10b | 1+1 | 5 | 5 | 4 | USB 5Gbps | |
| | Gen 2×1<sup>[c]</sup> | USB 3.1 | 128b/132b | 1+1 | 10 | 10 | ~9.7 | USB 10Gbps | |
| | Gen 1×2 | USB 3.2 | 8b/10b | 2+2 | 5 | 10 | 8 | | |
| | Gen 2×2<sup>[c]</sup> | | 128b/132b | 2+2 | 10 | 20 | ~19.39 | USB 20Gbps | |
| USB4 | Gen 2×1<sup>[c]</sup> | USB4 | 64b/66b<sup>[d]</sup> | 1+1 | 10 | 10 | ~9.697 | (transient/fallback)<sup>[e]</sup> | |
| | Gen 2×2<sup>[c]</sup> | | | 2+2 | 10 | 20 | ~19.39 | USB 20Gbps | |
| | Gen 3×1 | | 128b/132b<sup>[d]</sup> | 1+1 | 20 | 20 | ~19.39 | (transient/fallback)<sup>[e]</sup> | |
| | Gen 3×2 | | | 2+2 | 20 | 40 | ~38.79 | USB 40Gbps | |
| | Gen 4 symmetric | USB4 v2.0 | PAM-3<sup>[37]</sup> 11b/7t | 2+2 | ~40.58<sup>[f]</sup> | ~81.15 | ~80.46 | USB 80Gbps | |
| | Gen 4 asymmetric 3:1 | | | 3+1 | | 3×: ~121.725 1×: ~40.58 | 3×: ~120.69 1×: ~40.23 | — N/a<sup>[g]</sup> | |
| | Gen 4 asymmetric 1:3 | | | 1+3 | | | | — N/a<sup>[g]</sup> | |
| — N/a | TB3 Gen 2×2 | — N/a | 64b/66b | 2+2 | 10.3125 | 20.625 | 20 | — N/a | |
| | TB3 Gen 3×2 | | 128b/132b | 2+2 | 20.625 | 41.25 | 40 | — N/a | |

1. ↑ Names according to the newest specifications.
2. ↑ Raw data rate for one direction with only encoding overhead removed, but still neglecting processing overhead (up to a third).
3. 1 2 3 4 USB4 Gen 2 is different from USB 3.2 Gen 2. They both signify the same signalling rate of 10 Gbit/s, but use different encoding and differ on the electrical layer. They also have different requirements for signal quality.
4. 1 2 USB4 Gen 2 & 3 can use optional Reed–Solomon forward error correction (RS FEC). In this mode, 12 × 16 B (128 bit) symbols are assembled together with 2 B (12 bit + 4 bit reserved) synchronisation bits indicating the respective symbol types and 4 B of RS FEC to allow to correct up to 1 B of errors anywhere in the total 198 B block.
5. 1 2 USB4 is required to support dual-lane modes, but it uses single-lane operations during initialization of a dual-lane link; single-lane link can also be used as a fallback mode in case of a lane bonding error.
6. ↑ Per spec, lines run at 25.6 GBaud. One symbol contains 1 trit of information. Encoding transforms each group of 11 bits into 7 trits. 7 trits give 2187 different values or $log23≈1.585$ bits/trit. USB4 Version 2.0 Specification 2023, p84, sec. 3.2
7. 1 2 Optional features of USB 80Gbps connections and devices.

Thunderbolt 3 Gen 2 and Gen 3 and the USB4 Gen 2 and Gen 3 modes use very similar signaling. However, Thunderbolt 3 runs at slightly higher speeds, called legacy speeds, compared to rounded speeds of USB4.<sup>[38]</sup> It is driven slightly faster at 10.3125 Gbit/s (for Gen 2) and 20.625 Gbit/s (for Gen 3), as required by Thunderbolt specifications.

USB4 Gen 4 is normally referred to as a speed of "40 Gbps" or 40 Gbit/s, with the full connections based on it being referred to as 80, 120/40, 40/120 Gbit/s. But since the actual signaling is no longer binary, the actual raw bit rates no longer match those numbers exactly.

## USB4 capabilities by device type

### USB4 hub

A USB4 hub is defined by having 1 USB4 UFP and one or more USB4 DFP.

### USB4-based dock

A USB4-based dock is defined as a USB4 hub that also has more specialized outputs like HDMI or DP, but still keeping some USB4 DFP.

### USB4 peripheral device

A USB4 peripheral device is defined by not having any USB4 DFP. This means devices that are colloquially called "USB-C hubs" may use USB4 to support the dynamic bandwidth sharing or higher bandwidths of USB4. But they are not USB4 hubs if they do not have any USB4 DFP. Not having any USB4 DFP allows the peripheral to only support exactly those USB4 features that it has uses for, potentially simplifying its implementation considerably.

USB4 feature support<sup>[39]</sup>

| Feature | | Host | Hub (dock) | Peripheral device |
| --- | --- | --- | --- | --- |
| Type | | | | |
| USB4 connection | "20 Gbps" (Gen 2×2) | Yes | Yes | Yes |
| | "40 Gbps" (Gen 3×2) | Optional | Yes | Optional |
| | "80 Gbps" (Gen 4 symm.) | Optional | Optional | Optional |
| | "120/40 Gbps" (Gen 4 3:1) | Optional | Optional<sup>[a]</sup> | Optional |
| | "40/120 Gbps" (Gen 4 1:3) | Optional | Optional<sup>[a]</sup> | Optional |
| Tunneled | USB3 "10 Gbps" | Yes | Yes | Optional |
| | USB3 "20 Gbps" | Optional | Optional | Optional |
| | USB3 Gen T (variable bandwidth)<sup>[b]</sup> | Optional | Optional | Optional |
| | DisplayPort | Yes | Yes | Optional |
| | PCI Express | Optional<sup>[c]</sup> | Yes | Optional |
| | Host-to-host communications/ USB4 networking | Yes | Yes | — N/a |
| Native | USB3 "5 Gbps" (Gen 1×1) | Yes | Yes | Optional |
| | USB3 "10 Gbps" (Gen 2×1) | Yes | Yes | Optional |
| | USB3 "20 Gbps" (Gen 2×2) | Optional | Optional | Optional |
| | USB 2.0 (Low-, Full-, High-Speed)<sup>[d]</sup> | Yes | Yes | Optional |
| | DisplayPort Alternate Mode<sup>[e]</sup> | Yes | Yes | Optional |
| | Thunderbolt Alternate Mode on DFP | Optional<sup>[c]</sup> | 40 Gbit/s | — N/a |
| | Thunderbolt Alternate Mode on UFP | — N/a | 40 Gbit/s (before 2024) / Optional after<sup>[f]</sup> | Optional |
| | Other alternate modes | Optional | Optional | Optional |

1. 1 2 Even for "USB 80Gbps" USB4 hubs, supporting asymmetric connections (in either direction) is optional, but 80 Gbit/s support is a prerequisite for any asymmetric support.
2. ↑ USB3 Gen T tunneling has defined bandwidth options. They match the total USB4 speed numbers 10,20,40,80 and even asymmetric 40/120,120/40 connections. USB4 v2 specification, p536, tab.9-19
3. 1 2 Windows HLK requires any USB4 port support PCIe tunneling and TB3 compatibility. No minimum PCIe bandwidth requirements.<sup>[40]</sup>
4. ↑ As with USB3, USB2 connection runs on separate wires from main (USB3/USB4) connection. Tunneling is not required as it runs in parallel on the cable.
5. ↑ The USB4 specification makes no requirements on the minimum speed or capabilities of any DP output.
6. ↑ The 2024 version of the USB4 specification removed the requirement for USB4 hubs to support TB3 compatibility on its UFP. The requirement to support TB3 compatibility on DFP remains unaffected. USB4 v2 Specification September 2024, p712, sec. 13

## Cable compatibility

The Type-C standard supports cable backward/downward compatibility in many situations. The compatibility typically only breaks between the different families of standards (USB 2.0, USB 3.2, USB4). There are "passive" cables, which consist mainly of plain conductors that can be used and repurposed for any manner of signals in either direction and thus have the highest forward and backward compatibility. It also contains active or hybrid active (mix of active-conductive and optical) cables which the standard mandates to have vast backward compatibility support, so as to behave as if they were regular, passive cables in the eyes of the consumer.<sup>[41]</sup> But forward compatibility is limited for active cables due the active electronics inside. Only optically isolated active cables (OIAC), which should be clearly distinguishable by price, design, cable thickness, and advertising, are allowed to strip most of the backward compatibility away.

The Gen 4 transmission mode with PAM-3 uses signalling very different from that of previous modes. Every active component needs to explicitly support this new signaling, but it stays within all signal quality requirements of existing, passive Gen 3 cables (USB4 and TB3).

The direction of signalling also poses another challenge to active cables. Most USB signalling uses predefined wire-pairs for sending and others for receiving. But alternate modes, such as DP Alt mode may require to use all of the wire-pairs in the same direction. This switching of the direction of wire pairs makes active cables more complicated and therefore support for it is optional.

### Cable naming and relation to specification versions

USB-IF intends only for the new bandwidth-based logos and names to be used with consumers.<sup>[42]</sup> For cables, the type (passive, active) and the highest supported bandwidth are usually enough to uniquely identify a cable and its supported features. Although some active types make clear distinctions where further details on the type are required. Formally, a cable type and properties are defined by a distinct specification version, which was used during the development/design of said cable model, so each cable would be a valid and possibly certified cable according to a specific set of USB specification versions, like "Type-C 2.3, USB 3.2, USB4 Version 2.0". But the standard is also designed to be interoperable, in that a newer specification version typically adds new modes of operation, new cable types, but does not restrict previously existing things. Because that would make existing things incompatible with new products. For this purpose, even the older USB logos and labels did not include a specification version, but only stated "Certified USB SuperSpeed+ 10 Gbps". This logo identified cables that could support the 10 Gbit/s connection speeds of USB3 across both the USB 3.1 and USB 3.2 version, because the requirements for the cables have not changed. Thus, a precise specification version is usually not relevant and would not make a difference.

Transmission modes such as Gen2×2 are also irrelevant to cables, as valid cables are either full-featured, having all the high speed wire-pairs for up to dual-lane connections at the stated speed or they are USB2-only or some other specific and restrictive type, as listed below.

### USB4 cable compatibility

Overview of passive<sup>[43]</sup><sup>[44]</sup> and active Type-C cables<sup>[45]</sup> and their USB4 support

| Cable type | | Speed | Marketing names | Max. USB4 bit rate | Expected max. cable length<sup>[a]</sup> | Other support | | | | Power |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | Remarks | | | | | USB2 | USB3 | TB3 | DP | |
| USB2 | — N/a | | Hi-Speed USB | | ≤ 4m | Yes | No | No | No | USB PD: 60W or 100W or 240W |
| Full-Featured passive | — N/a | Gen 1 | USB 5Gbps | 20 Gbit/s<sup>[b]</sup> | ≤ 2m | Yes | 5 Gbit/s | 20 Gbit/s | Yes<sup>[c]</sup> | |
| | | Gen 2 | USB 20Gbps (USB 10Gbps deprecated) | 20 Gbit/s | ≤ 1m | Yes | Yes | 20 Gbit/s | | |
| | (incl. passive TB4 & TB5) | Gen 3 & Gen 4 | USB 40Gbps USB 80Gbps | 80 Gbit/s (or asymm.) | ≤ 0.8m | Yes | Yes | Yes<sup>[d]</sup> | Yes<sup>[c]</sup><sup>[e]</sup> | |
| Full-Featured active (also optical hybrid) | — N/a | Gen 2 | USB 20Gbps (USB 10Gbps deprecated) | 20 Gbit/s | < 5m | Yes | Yes | Yes | Optional<sup>[f]</sup> | |
| | (incl. active TB4) | Gen 3 | USB 40Gbps | 40 Gbit/s | | Yes | Yes | Yes<sup>[d]</sup> | Optional<sup>[f]</sup> TB up to 2m<sup>[e]</sup> | |
| | (incl. active TB5) | Gen 4 | USB 80Gbps | 80 Gbit/s (or asymm.) | | Yes | Yes | Yes<sup>[d]</sup> | | |
| | USB3 active | Gen 2 | ? | | | Yes | Yes | No | Optional | |
| OIAC | USB3 | Gen 2 | ? | | ≤ 50m | only if optical | Gen 2 only (10 / 20 Gbit/s) | No | Optional | — N/a |
| | USB4 | Gen 3 | ? | 40 Gbit/s | | | | Optional | | |
| | | Gen 4 | ? | 80 Gbit/s (asymm. optional) | | | | | | |
| Thunderbolt 3 | passive | Gen 2 | TB Logo without "3" | 20 Gbit/s | ≤ 2m | Yes | only 5 Gbit/s when > 1m<sup>[46]</sup> | 20 Gbit/s | Yes<sup>[c]</sup> | USB PD: 60W or 100W |
| | | Gen 3 | TB Logo + "3" | 80 Gbit/s (or asymm.)<sup>[47]</sup> | ≤ 0.8m | Yes | Yes | Yes | | |
| | active | Gen 3 | TB Logo + "3" | <sup>[g]</sup> | (longest available: 3m) | Yes | (mostly no)<sup>[48]</sup> | Yes | (mostly no)<sup>[49]</sup> | |
| | optical<sup>[50]</sup> | Gen 3 | TB Logo + "3" | | ? | No | No | Yes | No | — N/a |

1. ↑ Maximum cable lengths are not normative, but simply estimates of the USB specification, based on the expected physical limits of conventional copper cables.
2. ↑ USB4 Gen 2 signaling has less strict signal requirements than USB3 Gen 2 signaling. Spec compliant Gen 1 cables support USB4 Gen 2 / 20 Gbit/s connections
3. 1 2 3 No specific max. DP speed guaranteed by Type-C specification
4. 1 2 3 Old TB3 equipment may require an optional identification of the cable as "TB3 40 Gbit/s", because they predate the USB-C definition of Gen 3. Without this additional identification, these cables may only be seen as "20 Gbps" / Gen 2 by such equipment. Type-C Cable and Connector Specification 2023, p393
5. 1 2 TB4 & TB5 cables up to 2m length (active & passive) are "universal cables", including DP support. DP guarantees may only include the highest speeds covered by DP 1.4 for TB4 (HBR3) or DP 2.1 for TB5 (UHBR20).
6. 1 2 No specific max. DP speed guaranteed by Type-C specification. There are different implementations of active cable implementations that may behave differently.
7. ↑ The Apple TB3 Pro cable is one of the few active TB3 cables that supports DP and USB3. It is unclear if that is special behavior or the cable would be compatible to USB4 as well."Apple now sells a $129 Thunderbolt 3 Pro cable". theverge.com. The Verge. 2020-07-27. Retrieved 2024-08-09.

### DP Alt Mode support for USB4 cables

The Type-C specification does not name specific DP speeds that it considers supported for passive cables where support is optional for active cables. The USB-C presentation on DP Alt mode<sup>[51]</sup> calls out passive full-featured USB-C cables for their DisplayPort support and headroom for future DP speed increases. HBR3 was the highest available DP speed at the time.

Active cables may have additional complications, because the active electronics do not need to operate all high speed wire-pairs in the same direction for normal USB operations (but USB 80Gbps cables are mandated to support asymmetric connections, which includes at least some of the wire-pairs operating in either direction). Active cables can have further limitations, since the active electronics may only support specific signaling modes. There are 2 variants of active electronics. Linear ReDrivers only amplify the signal without any particular signaling mode or encoding in mind. ReTimers explicitly reconstruct the incoming signal for a higher quality result.

TB4 cables, even active ones, at least up to 2m in length, are guaranteed to support DP Alt mode. A specific maximum speed is also not mentioned, but the other requirements for TB4 all refer to DP 1.4 and its maximum speed of HBR3.<sup>[52]</sup><sup>: 9, 13 </sup> TB5 renews the same guarantee<sup>[53]</sup> for USB 80Gbps cables while referencing the DP 2.1 specification (up to UHBR20 speeds).

DP 2.1 aligned itself to the USB4 PHY layer, according to VESA, the creator of DisplayPort.<sup>[54]</sup> It is unclear how complete this alignment is. However, the UHBR10 DP speed matches USB4 Gen 2 in bit rate and encoding, whereas the UHBR20 DP speed matches USB4 Gen 3 in bit rate and encoding. A USB and DP certification service lists USB 5Gbps (Gen 1) cables as supporting UHBR10 speeds, which would fit for having the same requirements as USB4 20Gbit/s (Gen 2x2) connections.<sup>[55]</sup>

Anandtech reports<sup>[56]</sup> that "this also means that DP Alt Mode 2.0 should largely work with USB4-compliant cables, although VESA is being careful to avoid promising compatibility with all cables".

There are linear redrivers<sup>[57]</sup> and retimers<sup>[58]</sup> available that are advertised for USB4 Gen 3 speeds and all current DP speeds up to UHBR20 and including UHBR13.5.

## Thunderbolt compatibility

### Thunderbolt 3

The USB4 specification states that a design goal is to "Retain compatibility with existing ecosystem of USB and Thunderbolt products." Compatibility with Thunderbolt 3 is required for USB4 hubs, where this is optional for USB4 hosts and USB4 peripheral devices.<sup>[59]</sup> Compatible products need to implement 40 Gbit/s mode, at least 15W of supplied power and a different clock. Implementers need to sign the license agreement and register a Vendor ID with Intel.<sup>[60]</sup>

The USB4 protocol is based on and related to the operating principles of Thunderbolt 3. The USB4 specification simply defines which features to disable, downgrade and which parameters to change to get to an implementation compatible with Thunderbolt 3.<sup>[61]</sup> This includes, for example: limitation to daisy-chain topology (a hub must expose at most one USB4 DFP), downgrade of DP capabilities to DP 1.2, disabling any USB3 tunnel or the parallel USB 2.0 connection and switching back to the previous, slightly higher signaling rate of TB3. Any USB 3. x or USB 2.0 connection - if needed at all - is handled by PCIe-USB controllers and via the PCIe tunnel.

The TB3 connection is formally an Alt Mode and not a native USB operating mode. For this the extensible "vendor defined" mechanisms of USB PD are used to query cables and devices for support and to initiate the connection.

### Thunderbolt 4

During CES 2020, USB-IF and Intel stated their intention to allow USB4 products that optionally support any or all of the same functionality as Thunderbolt 4 products. The first products compatible with USB4 were Intel's Tiger Lake processors, with more devices appearing around the end of 2020.<sup>[62]</sup><sup>[63]</sup>

Thunderbolt 4 is a "solution brand"<sup>[64]</sup> around USB 40Gbps. Thunderbolt 4 mandates some features that are optional in USB4, including backward compatibility to Thunderbolt 3, minimum PCIe ("32 Gbps") and DP capabilities (2 DP tunnels, "4K60 each", HBR3+DSC).<sup>[52]</sup><sup>: 4 </sup>

For cables, it similarly mandates above-minimum features of at least 100W support and the less well defined "universality" for up to 2 meters.

Thunderbolt 4 even requires certain notebooks to support charging via Thunderbolt ports, which is otherwise independent of any USB4 support.

### Thunderbolt 5

Thunderbolt 5 is an upgrade over Thunderbolt 4 and likewise a solution brand around USB 80Gbps. It mandates even higher minimum PCIe ("64 Gbps") and DP capabilities (2 DP tunnels, "6K60 each", unclear min. DP speed). It also mandates support for asymmetric 120/40 Gbit/s connections from hosts to docks, but does not mention the reverse.<sup>[53]</sup><sup>: 19 </sup>

For cables, Thunderbolt 5 mandates 240W support and "universality" up to 2 meters.

Notably, other features that are part of the advertising of Thunderbolt 5, like USB3 at 20Gbit/s or support for 3 DP tunnels at speeds of up to UHBR20 are optional even for Thunderbolt 5. While Intel's own controllers widely support these features and some are even available from newer Thunderbolt 4 controllers, not every Thunderbolt 5 device or controller does. See Known USB4 Controllers.

## Pinout

Type-C receptacle pinout

USB4 uses the Type-C connector with its 24 pins in a symmetrical shell. Type-C has 12 A pins on the top and 12 B pins on the bottom.<sup>[65]</sup>

The CC configuration channel is used per the Type-C standard to detect connections, plug orientation (due to the reversible USB Type-C shell) and establishing USB PD communication to negotiate power and query the cable (eMarker) and opposing side for USB4 or TB3 capability.<sup>[66]</sup><sup>[67]</sup> If all participants support USB4, the entering of USB4 mode is initiated. If not, the port may fall back on other alternative modes such as Thunderbolt 3 Alt mode, DP Alt mode or USB3 connections.

Once USB4 connection has been requested, USB4 uses the SBU channel to manage the overall connection, initialization, disconnect.<sup>[68]</sup> All SuperSpeeed differential pairs are used for the main USB4 link. For Gen 2 and Gen 3 connections, TX1+, TX1−, RX1+, RX1− form lane one and TX2+, TX2−, RX2+, RX2− form lane two, each in sending and receiving direction respectively. Gen 4 connections can also use three pairs in one direction for the asymmetric modes. The differential D+ and D− pair is used for USB 2.0 transfer that runs independent of the other USB4 communication.<sup>[69]</sup> While USB3 communication happens via a "tunnel" inside the main USB4 link, any USB2 communication with potential USB2 devices continues to happen over the same wires as it would without USB4.

USB4 only requires that PD communication occurs and that the participants have agreed upon an initial power contract, before proceeding to USB4 negotiation. They are otherwise independent and power can be renegotiated at any point (including direction changes) without disturbing the USB4 link and is only guided by the Type-C and PD specifications, not by USB4 itself.

Type-C receptacle A pin layout

| Pin | Name | Description |
| --- | --- | --- |
| A1 | GND | Ground return |
| A2 | SSTXp1 ("TX1+") | SuperSpeed differential pair #1, TX, positive |
| A3 | SSTXn1 ("TX1-") | SuperSpeed differential pair #1, TX, negative |
| A4 | V<sub>BUS</sub> | Bus power |
| A5 | CC1 | Configuration channel |
| A6 | Dp1 | USB 2.0 differential pair, position 1, positive |
| A7 | Dn1 | USB 2.0 differential pair, position 1, negative |
| A8 | SBU1 | Sideband use (SBU) |
| A9 | V<sub>BUS</sub> | Bus power |
| A10 | SSRXn2 ("RX2-") | SuperSpeed differential pair #4, RX, negative |
| A11 | SSRXp2 ("RX2+") | SuperSpeed differential pair #4, RX, positive |
| A12 | GND | Ground return |

Type-C receptacle B pin layout

| Pin | Name | Description |
| --- | --- | --- |
| B12 | GND | Ground return |
| B11 | SSRXp1 | SuperSpeed differential pair #2, RX, positive |
| B10 | SSRXn1 | SuperSpeed differential pair #2, RX, negative |
| B9 | V<sub>BUS</sub> | Bus power |
| B8 | SBU2 | Sideband use (SBU) |
| B7 | Dn2 | USB 2.0 differential pair, position 2, negative<sup>[a]</sup> |
| B6 | Dp2 | USB 2.0 differential pair, position 2, positive<sup>[a]</sup> |
| B5 | CC2 | Configuration channel |
| B4 | V<sub>BUS</sub> | Bus power |
| B3 | SSTXn2 | SuperSpeed differential pair #3, TX, negative |
| B2 | SSTXp2 | SuperSpeed differential pair #3, TX, positive |
| B1 | GND | Ground return |

1. 1 2 There is only a single non-SuperSpeed differential pair in the cable. This pin is not connected in the plug/cable.

## Software support

USB4 is supported by:

- Linux kernel 5.6, released on 29 March 2020<sup>[70]</sup>
- macOS Big Sur (11.0), released on 12 November 2020<sup>[71]</sup>
- Windows 11, released with support for USB4 Version 1.0 on 5 October 2021<sup>[72]</sup>

- upgraded to USB4 Version 2.0 support including 80 Gbit/s around March 2024<sup>[73]</sup>

### Connection manager

Connection manager is the part of a USB4 host that manages connections across the entire USB4 topology, establishing of tunnels, handling any bandwidth reservations and data prioritization, like which DP tunnels can be established and at what speed. The USB4 driver in Windows 11 implements native OS support of USB4, where the connection manager is part of a driver that only works with matching controllers. Older controllers had the connection manager implemented inside their firmware and thus required far less support from the OS.

On Linux, the USB4 and Thunderbolt driver (named "thunderbolt") supports both firmware-managed and also OS-managed controllers via the same tools.

## Hardware support

Brad Saunders, CEO of the USB Promoter Group, anticipates that most PCs with USB4 will support Thunderbolt 3, but for phones the manufacturers are less likely to implement Thunderbolt 3 support.<sup>[74]</sup>

On 3 March 2020, Cypress Semiconductor announced new Type-C power (PD) controllers supporting USB4, CCG6DF as dual port and CCG6SF as single port.<sup>[75]</sup>

In November 2020, Apple unveiled MacBook Air (M1, 2020), MacBook Pro (13-inch, M1, 2020) and Mac mini (M1, 2020), featuring two USB 40Gbps (USB4 Gen 3) ports.

AMD also stated that Zen 3+ (Rembrandt) processors will support USB4<sup>[76]</sup> and released products do have this feature after a chipset driver update.<sup>[77]</sup> However, AMD has only announced support for USB 20Gbps (USB 3.2 Gen 2×2) in Zen 4 processors that were released in September 2022.<sup>[78]</sup><sup>[79]</sup> Intel supported Thunderbolt 3 and USB-C with their 8th generation mobile processors in 2018. For example, the Lenovo P52 has dual TB3 ports on the rear. TB/USB has evolved as Intel is able to refine logic design.

### Known USB4 controllers

The following table of USB4 controllers lists what features the controllers could support. The boards or products in which they are used can often influence the specific supported features, for example by not connecting all inputs, configuring the controller differently for compatibility or power saving or by combining it with other, lower tier components.

For example, many USB4 controllers Intel builds into their CPUs require further external components such as ReTimers to reach the full 40 Gbit/s speeds. They can also be used in simpler configurations for only 20 Gbit/s.<sup>[80]</sup>

Features of alternate connections, such as the native DP or USB3 speeds - which can differ from the speeds supported for DP and USB3 tunnels inside USB4 connections - may also depend on other components, such as the ReTimers used.<sup>[81]</sup>

Known USB4 Controllers

| Manufacturer | Controller | Family | Type | native managed<sup>[a]</sup> | USB4 ver. | Speed Gbit/s | USB4 Ports (up / down) | DP In / out protocol adapters<sup>[b]</sup> | USB3 Gbit/s | PCIe<sup>[c]</sup> | TB3 compat. | Other ports | Certified |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel | JHL8540<sup>[82]</sup> | Maple Ridge | Host | No | 1 | 40 | 2 dn | 2 in DP 1.4 (up to HBR3) | 10 (integ. ctrl.) | x4 Gen 3 ("32 Gbit/s") | Yes | — N/a | TB4 |
| | JHL8440<sup>[83]</sup> | Goshen Ridge | Hub / Peri. | — N/a | | | 1 up, 3 dn | 2 out DP 1.4 (up to HBR3) | 10 (hub, integ. ctrl.) | (32 Gbit/s) | | PCIe x1 Gen 3 dn, 1 USB3 dn | |
| | JHL8140<sup>[citation needed ]</sup> | Hoover Ridge | Peri. | | | | 1 up | 2 out DP 1.4 (up to HBR3) | 10 (hub, integ ctrl.) | — N/a | | 3 USB3/DP down, 1 USB3 dn | |
| | JHL9540<sup>[84]</sup> | Barlow Ridge | Host | Yes | 2 | | 2 dn | 3 in DP 2.1 (up to UHBR10, +UHBR20)<sup>[d]</sup> | 20 (integ. ctrl.) | x4 Gen 4 ("64 Gbit/s") | | 1 DP out<sup>[e]</sup> | |
| | JHL9440<sup>[85]</sup> | | Hub / Peri. | — N/a | | | 1 up, 3 dn | 3 out 2 in DP 2.1 (up to UHBR10, +UHBR20)<sup>[d]</sup> | 20 (hub, integ. ctrl.) | x4 Gen 4 ("64 Gbit/s") | | 2 DP in, 1 USB3 dn | |
| | JHL9580<sup>[86]</sup><sup>[87]</sup> | | Host | Yes | | 80 | 2 dn | 3 in DP 2.1 (up to UHBR10, +UHBR20)<sup>[d]</sup> | 20 (integ. ctrl.) | x4 Gen 4 ("64 Gbit/s") | | 1 DP out<sup>[e]</sup> | TB5 |
| | JHL9480<sup>[88]</sup> | | Hub / Per. | — N/a | | | 1 up, 3 dn | 3 out 2 in DP 2.1 (up to UHBR10, +UHBR20)<sup>[d]</sup> | 20 (hub, integ. ctrl.) | x4 Gen 4 ("64 Gbit/s") | | 2 DP in, 1 USB3 dn | |
| | Tiger Lake<sup>[89]</sup> | CPU-integrated | Host | No | 1 | 40 | up to 2 + 2 dn<sup>[f]</sup> | 2 in/group: up to HBR3 | 10 | (32 Gbit/s) | | — N/a | TB4 |
| | Alder Lake<sup>[90]</sup> | | | Yes | | | | | 10<sup>[g]</sup> | — N/a | | | |
| | Raptor Lake<sup>[91]</sup> | | | | | | | | 10 (20 internal)<sup>[g]</sup> | | | native output:<sup>[h]</sup> DP UHBR10, +UHBR20,<sup>[d]</sup> USB3 20G | |
| | Meteor Lake<sup>[92]</sup> | | | | | | | | 20<sup>[g]</sup> | | | native output:<sup>[h]</sup> DP UHBR10, +UHBR20<sup>[d]</sup> | |
| | Lunar Lake<sup>[93]</sup> | | | | | | up to 2 +1 dn<sup>[f]</sup> | | | | | | |
| | Arrow Lake<sup>[94]</sup> | | | | | | 2 dn | | | | | | |
| AMD | AMD Renoir, Phoenix<sup>[95]</sup> | | | | | | up to 1+1 dn<sup>[f]</sup> | 2 in/port up to HBR3 | 10 | — N/a | | native output:<sup>[h]</sup> DP UHBR10 | ? |
| | AMD Strix Point<sup>[96]</sup> | | | | | | | | | | | | TB4 <sup>[97]</sup><sup>[98]</sup> |
| | AMD Strix Halo<sup>[99]</sup> | | | | | | | | | | | native output:<sup>[h]</sup> DP UHBR20<sup>[i]</sup> | |
| Apple | M1/2 | Apple USB4/TB3 | Host | ? | 1 | 40 | ? | 1 in/port up to HBR3 | 10 | — N/a | | — N/a | TB3 |
| | M1-3 Pro, Max, M4 | Apple TB4 | | | | | | 2 in/port up to HBR3 | | | | | TB4 |
| | M3 Ultra, M4 Pro/Max<sup>[citation needed ]</sup> | Apple TB5 (1st gen) | | | 2 | 80 | | 2 in/port up to UHBR10, +UHBR20<sup>[d]</sup> | | | | | TB5 |
| | M5 Pro<sup>[100]</sup> | Apple TB5 (2nd gen) | | | | | | 3 in/port up to UHBR10, +UHBR20 ?<sup>[d]</sup> | 10 ? | | | | |
| | M5 Max<sup>[100]</sup> | | | | | | | 4 in/port up to UHBR10, +UHBR20 ?<sup>[d]</sup> | | | | | |
| Via | VL830<sup>[101]</sup> | — N/a | Peri. | — N/a | 1 | 40 | 1 up | 1 out: DP 1.4 (up to HBR3) | 10 (hub) | No | No | 5 USB3 dn, 1 USB2 dn | — N/a |
| | VL832<sup>[102]</sup> | | | | | | | | | | | | USB4 |
| Asmedia | ASM2464PD<sup>[103]</sup> | | Peri. / NVMe | | | | 1 up | — N/a | 20 (peripheral) | x4 Gen 4 ("64 Gbit/s") | Yes | (USB3 NVMe ctrl., only integ. PD) | TB4, USB4 |
| | ASM2464PDX<sup>[104]</sup> | | Peri. / NVMe | | | | 1 up | | 20 (peripheral) | x4 Gen 4, (bifurcat. x1) | Yes | (USB3 NVMe ctrl.) | TB4, USB4 |
| | ASM4242<sup>[105]</sup> | | Host | Yes | | | 2 dn | 2 in: DP 1.4 (up to HBR3) | 20 (integ. ctrl.) | x4 Gen 4 ("64 Gbit/s") | Yes | — N/a | TB4, USB4 |
| Realtek | RTX5490<sup>[106]</sup><sup>[107]</sup> | | Peri. / Hub | — N/a | 1 | 40 | 2 dn | USB4 up/dn: UHBR20, ? | 20 (hub, integ. ctrl.) | ? | Yes | 2 USB3 20G, 1 DP UHBR20 | USB4 |

1. ↑ Host controller is not managing itself with onboard firmware, but via ACPI and USB4 standard with generic OS drivers, such as Windows 11 USB4 drivers. Only applicable to host controllers. All other controllers have always been managed by the host's connection manager, no matter if that is implemented in firmware or by the OS.
2. ↑ Protocol adapters are what converts between a tunnel and a connection external to USB4. DP In adapters map directly to some input from a GPU. DP Out adapters may be shared across multiple physical outputs, in which case they limit how many can be used at the same time.
3. ↑ Main PCIe port of the controller. Not applicable for CPU-integrated host controllers. If PCIe is only used internal to the controller, PCIe throughput specifications are rarely given.
4. 1 2 3 4 5 6 7 8 9 Supports UHBR10 and all lower speeds. And UHBR20, while not supporting UHBR13.5 speeds. UHBR10 and UHBR20 are aligned to USB4 Gen 2 and Gen 3 respectively, UHBR13.5 is not aligned to any existing USB4 signaling.
5. 1 2 Unclear how much the output can do / be used for yet. Per leak "side port", may only be a passthrough of the third DP input
6. 1 2 3"2+2" indicates 2 separate dual-port USB4 host routers. But because integrated into the CPU, can share functionality that is not technically part of USB4 host router, like USB3. Systems may share a common USB3 controller, supplying 1 USB3 root port per USB4 port, similar with PCIe ports.
7. 1 2 3 USB3 controller shared across all integrated USB4 ports
8. 1 2 3 4 What the respective USB4 ports can output directly, instead of tunneled through USB4. Can be higher than tunneled support, as not limited by the USB4 specification and technically independent of USB4 operations/connections.
9. ↑ Unclear, whether this includes UHBR13.5 support, unlike competing Intel products

## References

1. ↑ USB4 Version 2.0 Specification 2023
2. 1 2"USB-IF Announces Publication of New USB4 Specification to Enable USB 80Gbps Performance" (PDF). USB-IF. USB Implementers Forum. 2022-10-18. Retrieved 2023-01-19.
3. ↑ Type-C Cable and Connector Specification 2023
4. ↑ Type-C Cable and Connector Specification, p216f, sec. 4.6
5. 1 2 USB Power Delivery Specification 2023
6. ↑ USB4 Version 2.0 Specification 2023, p1, sec. 1.5, p12, sec. 2
7. ↑ USB4 Version 2.0 Specification 2023, p15, sec. 2.1.5
8. ↑ Hill, Brandon (2019-03-04). "USB4 Leverages Thunderbolt 3 Protocol Doubling Speeds To 40Gbps". HotHardware. Archived from the original on 2021-10-23. Retrieved 2020-04-28.
9. ↑"USB4 announced with 40Gbps bandwidth, it's based on Thunderbolt 3". GSMArena.com. Archived from the original on 2022-01-15. Retrieved 2020-04-29.
10. ↑"With USB 4, Thunderbolt and USB will converge". 2019-03-04. Archived from the original on 2022-09-10. Retrieved 2020-05-01.
11. ↑ Hagedoorn, Hilbert (2019-06-13). "USB 4.0 Will Arrive in Late 2020". Guru3D. Archived from the original on 2021-10-26. Retrieved 2020-04-30.
12. ↑ USB Promoter Group (2019-03-04). "USB Promoter Group Announces USB4 Specification" (PDF). usb.org. Retrieved 2024-12-21.
13. ↑"USB4 Specification". p1, sec 1.4 Design Goals. Archived from the original on 2021-04-19.
14. ↑ Dr. Cutress, Ian (2020-07-08). "Intel Thunderbolt 4 Update: Controllers and Tiger Lake in 2020". Archived from the original on 2020-07-08. Retrieved 2024-12-21.
15. ↑"Introducing Thunderbolt 4: Universal Cable Connectivity for Everyone". 2020-07-08. Retrieved 2024-12-21.
16. ↑"USB Promoter Group Announces USB4 Version 2.0". www.businesswire.com. 2022-09-01. Archived from the original on 2022-09-02. Retrieved 2022-09-02.
17. ↑ Porter, Jon (2022-09-30). "USB kills off SuperSpeed branding as it tries to simplify its ubiquitous connector". The Verge. Retrieved 2024-08-05.
18. ↑ Ganesh, T S (2023-10-12). "Intel Unveils Barlow Ridge Thunderbolt 5 Controllers - TB5 Launching In 2024". Archived from the original on 2023-09-12. Retrieved 2024-12-21.
19. ↑"Intel Introduces Thunderbolt 5 Connectivity Standard". 2022-10-12. Retrieved 2024-12-21.
20. ↑ USB4 Version 2.0 Specification 2023, p13ff, fig. 2-1 USB4/USB3.2 Dual Bus System Architecture
21. ↑ USB4 Version 2.0 Specification 2023, p12ff, sec. 2 Architectural Overview
22. ↑ USB 2.0 Specification 2024
23. ↑ USB 3.2 Specification 2022
24. ↑"Intel® JHL8540 Thunderbolt™ 4 Controller Product Specifications". www.intel.com. Retrieved 2024-08-06.
25. ↑ Type-C Cable and Connector Specification 2023, p244 sec. 5.3
26. ↑ USB4 Version 2.0 Specification Inter-Domain Service 2023
27. ↑ USB4 Version 2.0 Specification 2023, p13
28. ↑ USB4 Version 2.0 Specification 2023, p487
29. ↑ USB4 Version 2.0 Specification Connection Manager Guide 2023, p59, sec. 6.1
30. ↑ USB4 Version 2.0 Specification 2023, p660, sec. 11.1.1.1.3
31. ↑ USB4 Version 2.0 Specification Inter-Domain Service 2023, 5.1 Ethernet over USB4 (USB4Net), p25f
32. 1 2"Introducing RDMA over USB4 on Windows: run larger local AI models across PCs". Microsoft Community Hub. Microsoft. 2026-11-19. Retrieved 2026-11-28.
33. ↑"TN3205: Low-latency communication with RDMA over Thunderbolt". Apple Developer Documentation. Apple Inc. 2026-04-13. Retrieved 2026-11-28.
34. ↑"Thunderbolt-ibverbs: We have InfiniBand at home". Hellas Blog. 2026-05-28. Retrieved 2026-11-28.
35. ↑ Larabel, Michael (2026-06-22). "USB4STREAM Merged For Linux 7.2 To Quickly Send Data Between USB4 Connected Systems". Phoronix. Retrieved 2026-11-28.
36. 1 2 USB Trademark Requirements Chart from USB-IF
37. ↑ Team GraniteRiverLabs (2023-01-17). "Welcome to the 80Gpbs Ultra-High Speed Era of USB4". www.graniteriverlabs.com. GraniteRiverLabs Taiwan. Archived from the original on 2023-02-21. Retrieved 2023-02-21.
38. ↑"How to Test and Troubleshoot USB4" (PDF). Archived (PDF) from the original on 2022-09-10. Retrieved 2022-07-25.
39. ↑ USB4 Version 2.0 Specification 2023, p17ff, sec. 2.1.1.4
40. windows-driver-content (2022-05-18). "USB4 Systems PCIe Tunneling Support". learn.microsoft.com. Retrieved 2024-08-05.
41. ↑ Type-C Cable and Connector Specification 2023, p261 para. 3
42. ↑"USB Branding Session 2019" (PDF). usb.org. 2020-02-07. p16. Retrieved 2024-07-08.
43. ↑ Type-C Cable and Connector Specification 2023, p42, Tab 3-1
44. ↑"How to Beat the Maximum USB Cable Length Limit". blog.tripplite.com. Retrieved 2024-03-14.
45. ↑ Type-C Cable and Connector Specification 2023, p261 sec. 6
46. ↑"Cable Matters 107002 40 Gbps / 20 Gbps Thunderbolt 3 Cable". kb.cablematters.com. 2024-10-09. Retrieved 2024-08-12. When connected to USB-C devices, the data rate can reach 10 Gbps (0.5m & 1m) and 5 Gbps (2m).
47. ↑ Type-C Cable and Connector Specification 2023, p246, fig. 5-1
48. ↑"USB-C Cables, Thunderbolt 3 Cables - How to tell them apart". archive.caldigit.com. CalDigit. Retrieved 2024-08-08.
49. ↑"How to select a Thunderbolt 3 cable?". chargerlab.com. 2019-05-11. Retrieved 2024-08-08.
50. ↑"Corning Thunderbolt™ 3 Optical Cable (40 Gb/s)" (PDF). Corning. Retrieved 2024-08-08.
51. ↑"VESA – DisplayPortTM Alternate Mode on USB-C®" (PDF). 2019-11-19. p23. Retrieved 2024-08-08.
52. 1 2"Intel Thunderbolt 4™ Announcement Press Deck" (PDF). Intel. Retrieved 2024-08-08.
53. 1 2"Thunderbolt 5™ Press Deck" (PDF). thunderbolttechnology.net. Intel. Retrieved 2024-08-09.
54. ↑"VESA Releases DisplayPort 2.1 Specification". Retrieved 2024-08-06.
55. ↑"Specification and Test Overview of DisplayPort™ 2.1". Granite River Labs. Ultra High Bit Rate in DisplayPort™ 2.1. Retrieved 2024-08-08.
56. ↑"DisplayPort Alt Mode 2.0 Spec Released: Defining Alt Mode for USB4". Anandtech. Archived from the original on 2020-04-30. Retrieved 2024-08-08.
57. ↑"PI2DPX2020". Diodes. 2011-03-02. Retrieved 2024-08-08.
58. ↑"KM864742". Nuvoton. Retrieved 2024-08-09.
59. ↑ USB4 Specification V1.0 August 2019 Chapter 13: "A USB4 host and USB4 peripheral device may optionally support TBT3-Compatibility. If a USB4 host or USB4 peripheral device supports TBT3-Compatibility, it shall do so as defined in this chapter".
60. ↑"USB4 Thunderbolt3 Compatibility Requirements Specification – USB-F". Archived from the original on 2021-11-24. Retrieved 2021-11-13.
61. ↑ USB4 Version 2.0 Specification 2023, p709ff, sec. 13 Interoperability with Thunderbolt 3 (TBT3) Systems
62. ↑"USB4 devices are clear to roll out next year". Engadget. 2019-09-03. Archived from the original on 2021-11-24. Retrieved 2020-04-28.
63. ↑ Maislinger, Florian (2019-06-14). "First USB 4 devices to be launched at the end of 2020". Archived from the original on 2021-11-24. Retrieved 2020-04-28.
64. ↑"Intel® Core™ Ultra 200H and 200U Series Processors USB Type-C Sub System". Intel.com. Retrieved 2026-01-10. Thunderbolt™ 4 is a USB Type-C solution brand which requires the following elements...
65. ↑"The Relationship Between USB4 and the USB Type-C Connector". Total Phase Blog. 2020-02-18. Archived from the original on 2022-09-10. Retrieved 2022-04-05.
66. ↑ Type-C Cable and Connector Specification 2023, p260, fig. 5-1 USB4 Discovery and Entry Flow Model
67. ↑ Leung, Benson (2018-11-19). "USB Type-C's Configuration Channel". Medium. Archived from the original on 2022-04-05. Retrieved 2022-04-05.
68. ↑ USB4 Version 2.0 Specification 2023, p25
69. ↑"USB4 Specification". www.usb.org. Archived from the original on 2022-04-14. Retrieved 2022-04-05.
70. ↑"Linux 5.6 Kernel Released With WireGuard, USB4, New AMD + Intel Hardware Support – Phoronix". Phoronix.com. Archived from the original on 2021-11-02. Retrieved 2020-04-28.
71. ↑"Introducing the next generation of Mac". apple.com. 2020-11-10. Archived from the original on 2021-03-01. Retrieved 2020-11-13.
72. ↑"Introduction to the USB4 connection manager in Windows". docs.microsoft.com. 2021-09-03. Archived from the original on 2021-11-03. Retrieved 2021-11-03.
73. ↑"February 29, 2024—KB5034848 (OS Builds 22621.3235 and 22631.3235) Preview - Microsoft Support". support.microsoft.com. Retrieved 2024-08-05.
74. ↑ Piltch, Avram (2021-04-20). "USB 4: Everything We Know So Far". Tom's Hardware. Archived from the original on 2021-06-30. Retrieved 2020-04-30.
75. ↑ Shilov, Anton. "Cypress Announces USB 3.2 & USB4-Ready Controllers: EZ-PD CCG6DF & CCG6SF". www.anandtech.com. Archived from the original on 2021-12-06. Retrieved 2020-04-28.
76. ↑ Cutress, Ian (2022-01-04). "AMD Announces Ryzen 6000 Mobile CPUs for Laptops: Zen3+ on 6nm with RDNA2 Graphics". Anandtech. Archived from the original on 2022-06-25. Retrieved 2022-07-26.
77. ↑ Klotz, Aaron (2022-06-28). "AMD Introduces USB 4 Support in Chipset Update for Ryzen 6000 Mobile (Updated)". Tom's Hardware.
78. ↑ Bonshor, Gavin (2022-05-23). "AMD Ryzen 7000 Announced: 16 Cores of Zen 4, Plus PCIe 5 and DDR5 for Socket AM5, Coming This Fall". Anandtech. Archived from the original on 2022-07-26. Retrieved 2022-07-26.
79. ↑"AMD confirms Zen4 & Ryzen 7000 series lineup: Raphael in 2022, Dragon Range and Phoenix in 2023". VideoCardz.com. Retrieved 2022-11-29.
80. ↑"13th Generation Intel® Core™ Datasheed, Volume 1 of 2". intel.com. Retrieved 2026-01-09.
81. ↑"13th Generation Intel® Core™ Datasheed, Volume 1 of 2". intel.com. P/H/H Refresh Processor Line Platform Diagram, footnote 2. Retrieved 2026-01-09.
82. ↑"Intel JHL8540 USB4 Controller Specifications".
83. ↑"Intel JHL8440 USB4 Controller Specifications".
84. ↑"Intel JHL9540 USB4 Controller Specifications".
85. ↑"Intel JHL9440 USB4 Controller Specifications".
86. ↑"Intel JHL9580 USB4 Controller Specifications".
87. ↑"Barlow Ridge Leak".
88. ↑"Intel JHL9480 USB4 Controller Specifications".
89. ↑"Intel Tiger Lake CPU Specifications".
90. ↑"Intel Alder Lake CPU Specifications".
91. ↑"Intel Raptor Lake CPU Specifications".
92. ↑"Intel Meteor Lake CPU Specifications".
93. ↑"Intel Lunar Lake CPU Specifications".
94. ↑"Intel Arrow Lake CPU Specifications".
95. ↑"AMD Ryzen™ 7 7840HS specifications". amd.com. Retrieved 2026-01-09.
96. ↑"AMD Ryzen™ AI 9 HX 370 specifications". amd.com. Retrieved 2026-01-09.
97. ↑"HP Elitebook X G1a 14 Notebookcheck Review". Retrieved 2026-01-09.
98. ↑"HP ZBook G1a 14 Notebookcheck Review". Retrieved 2026-01-09.
99. ↑"AMD Ryzen™ AI Max+ 395 specifications". amd.com. Retrieved 2026-01-09.
100. 1 2"Macbook Pro M5 External Display Support". Retrieved 2026-04-06.
101. ↑"Via VL830 USB4 Controller Specifications".
102. ↑"Via VL832 USB4 Controller Specifications".
103. ↑"ASM2464PD USB4 Controller Specifications".
104. ↑"ASM2464PDX USB4 Controller Specifications".
105. ↑"ASM4242 USB4 Controller Specifications".
106. ↑"Realtek Launched Worldwide First USB-IF Fully Certified (TID: 11930) Multi-Port USB4 Hub Controller (RTS5490), Integrating USB Type C/PD Functionality".
107. ↑"RealTek RTS5490 USB4 hub controller port analysis".

## Specification references

- "USB Type-C® Cable and Connector Specification Release 2.3 | USB-IF". usb.org. USB-IF. Retrieved 2024-08-05.
- "USB4® Specification v2.0 | USB-IF". usb.org. USB-IF. Retrieved 2024-08-05.

- "USB4® Specification v2.0, Adopters Agreement | USB-IF". usb.org. USB-IF. Retrieved 2024-08-05.
- "USB4® Specification v2.0, Connection Manager Guide | USB-IF". usb.org. USB-IF. Retrieved 2024-08-05.
- "USB4® Specification v2.0 Inter-Domain Service | USB-IF". usb.org. USB-IF. Retrieved 2024-08-05.
- "USB4® Specification v2.0 with Errata and ECN through September 25, 2024 | USB-IF". usb.org. USB-IF. Retrieved 2026-03-25.
- "USB Power Delivery | USB-IF". usb.org. USB-IF. Retrieved 2024-08-05.
- "USB 2.0 Specification | USB-IF". usb.org. Retrieved 2024-08-05.
- "USB 3.2 Revision 1.1 - June 2022 | USB-IF". usb.org. USB-IF. Retrieved 2024-08-05.