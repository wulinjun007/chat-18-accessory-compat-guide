来源：https://en.wikipedia.org/wiki/Thunderbolt_(interface)（抓取于 2026-12-17，上海时间）

Page image: https://thumb.wikimedia.org/wikipedia/en/thumb/0/06/Thunderbolt_Symbol.svg/250px-Thunderbolt_Symbol.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail

Thunderbolt (interface)

Thunderbolt

| | | |
| --- | --- | --- |
| Production history | | |
| Designer | Apple Intel | |
| Produced | Since February 24, 2011; 15 years ago<sup>[1]</sup> | |
| Superseded | IEEE 1394 (FireWire) ExpressCard | |
| General specifications | | |
| Length | Copper: up to 3 m (9.8 ft) Optical: Up to 60 m (200 ft)<sup>[2]</sup> | |
| Width | 7.4 mm plug (8.3 mm receptacle) | |
| Height | 4.5 mm plug (5.4 mm receptacle) | |
| Hot pluggable | Yes | |
| Daisy chain | Up to 6 devices<sup>[2]</sup> Thunderbolt 4: Hub support<sup>[3]</sup><sup>[4]</sup> | |
| External | Yes | |
| Audio signal | Via DisplayPort protocol or USB-based external audio cards. Supports audio through HDMI converters. | |
| Video signal | Via DisplayPort protocol | |
| Pins | Thunderbolt 1 and 2: 20 Thunderbolt 3, 4 and 5: 24 | |
| Connector | Thunderbolt 1 and 2: Mini DisplayPort Thunderbolt 3, 4, and 5: USB-C | |
| Electrical | | |
| Max. voltage | Thunderbolt 1 and 2: 18 V (bus power) Thunderbolt 3, 4, and 5: 5 V | |
| Max. current | Thunderbolt 1 and 2: 550 mA (9.9 W max.) Thunderbolt 3, 4, and 5: 3000 mA (15 W) | |
| Data | | |
| Data signal | Yes | |
| Bitrate | Thunderbolt 1: d2 channels, 10 Gbit/s each (20 Gbit/s in total)<sup>[5]</sup> Thunderbolt 2: 20 Gbit/s in total Thunderbolt 3 and 4: 40 Gbit/s bidirectional Thunderbolt 5: 80 Gbit/s bidirectional | |
| Protocol | Thunderbolt 1: PCI Express 2.0 × 4,<sup>[5]</sup> DisplayPort 1.1a<sup>[2]</sup> Thunderbolt 2: PCI Express 2.0 × 4, DisplayPort 1.2 Thunderbolt 3: PCI Express 3.0 × 4, DisplayPort 1.2,<sup>[6]</sup> USB 3.1 Gen 2 Thunderbolt 4: PCI Express 3.0 × 4, DisplayPort 2.0, USB4 Thunderbolt 5: PCI Express 4.0 × 4, DisplayPort 2.1, USB4 | |
| Pinout | | |
| Pin 1 | GND | Ground |
| Pin 2 | 'HPD' | Hot plug detect |
| Pin 3 | HS0TX(P) | HighSpeed transmit 0 (positive) |
| Pin 4 | HS0RX(P) | HighSpeed receive 0 (positive) |
| Pin 5 | HS0TX(N) | HighSpeed transmit 0 (negative) |
| Pin 6 | HS0RX(N) | HighSpeed receive 0 (negative) |
| Pin 7 | GND | Ground |
| Pin 8 | GND | Ground |
| Pin 9 | LSR2P TX | LowSpeed transmit |
| Pin 10 | GND | Ground (reserved) |
| Pin 11 | LSP2R RX | LowSpeed receive |
| Pin 12 | GND | Ground (reserved) |
| Pin 13 | GND | Ground |
| Pin 14 | GND | Ground |
| Pin 15 | HS1TX(P) | HighSpeed transmit 1 (positive) |
| Pin 16 | HS1RX(P) | HighSpeed receive 1 (positive) |
| Pin 17 | HS1TX(N) | HighSpeed transmit 1 (negative) |
| Pin 18 | HS1RX(N) | HighSpeed receive 1 (negative) |
| Pin 19 | GND | Ground |
| Pin 20 | DPPWR | Power |
| This is the pinout for both sides of the connector, the source side and the sink side. The cable is actually a crossover cable. It swaps all receive and transmit lanes; e.g., HS1TX(P) of the source is connected to HS1RX(P) of the sink. | | |

Thunderbolt is the brand name of a hardware interface for the connection of external peripherals to a computer. It was developed by Intel in collaboration with Apple.<sup>[7]</sup><sup>[8]</sup> It was initially marketed under the name Light Peak and first sold as part of an end-user product on February 24, 2011.<sup>[1]</sup>

Thunderbolt combines PCI Express (PCIe) and DisplayPort (DP) into two serial signals<sup>[9]</sup><sup>[10]</sup> and provides DC power via a single cable. Up to six peripherals may be supported by a single connector through various topologies. Thunderbolt 1 and 2 use the same connector as Mini DisplayPort (MDP), whereas Thunderbolt 3, 4, and 5 use the USB-C connector and support USB devices.

## Description

Symbol used on Thunderbolt ports

Former Thunderbolt logo, used until September 2023

Thunderbolt 1 or 2 connector

Thunderbolt link connections Intel provides two types of Thunderbolt controllers: a two-port and a one-port type. Both peripherals and computers require controllers.

Block diagram of a typical Thunderbolt 3 dock

Thunderbolt 2 port on a MacBook Pro

Thunderbolt controllers multiplex one or more individual data lanes from connected PCIe and DisplayPort devices for transmission via two duplex Thunderbolt lanes, then de-multiplex them for use by PCIe and DisplayPort devices on the other end.<sup>[2]</sup> A single Thunderbolt port supports up to six Thunderbolt devices via hubs or daisy chains; as many of these as the host has DP sources may be Thunderbolt monitors.<sup>[11]</sup> A device with fewer than four PCIe lanes still qualifies as a Thunderbolt device but will not support the full capabilities and speeds of Thunderbolt.

A single Mini DisplayPort monitor or other device of any kind may be connected directly or at the very end of the chain. Thunderbolt is interoperable with DP-1.1a compatible devices. When connected to a DP-compatible device, the Thunderbolt port can provide a native DisplayPort signal with four lanes of output data at no more than 5.4 Gbit/s per Thunderbolt lane. When connected to a Thunderbolt device, the per-lane data rate achieves 10 Gbit/s and the four Thunderbolt lanes are configured as two duplex lanes, each 10 Gbit/s, comprising one lane of input and one lane of output.<sup>[2]</sup>

Thunderbolt can be implemented on PCIe graphics cards, which have access to DisplayPort data and PCIe connectivity, or on the motherboard of computers with onboard video, such as the MacBook Air.<sup>[11]</sup><sup>[12]</sup><sup>[13]</sup>

The interface was originally intended to run exclusively on an optical physical layer using components and flexible optical fiber cabling developed by Intel partners and at Intel's Silicon Photonics lab. It was initially marketed under the name Light Peak<sup>[14]</sup> and, after 2011, as Silicon Photonics Link.<sup>[15]</sup> However, it was eventually discovered that conventional copper wiring could furnish the desired 10 Gbit/s per channel at lower cost.

This copper-based version of the Light Peak concept was co-developed by Apple and Intel. Apple registered Thunderbolt as a trademark but later transferred the mark to Intel, which held overriding intellectual property rights.<sup>[16]</sup> Thunderbolt was commercially introduced on Apple's 2011 MacBook Pro, using the same Apple-developed connector as Mini DisplayPort.

In January 2013, Sumitomo Electric Industries began selling optical Thunderbolt cables of up to 30 m (100 ft) in length in Japan,<sup>[17]</sup> while in late September 2013, Corning Inc. started selling fiber-optic cables of up to 60 m (200 ft) in length in the United States.<sup>[18]</sup>

## History

### Introduction (2009)

Intel introduced Light Peak at the 2009 Intel Developer Forum (IDF), using a prototype Mac Pro logic board to run two 1080p video streams plus LAN and storage devices over a single 30-meter optical cable with modified USB ends.<sup>[19]</sup> The system was driven by a prototype PCI Express card, with two optical buses powering four ports.<sup>[20]</sup> Jason Ziller, head of Intel's Optical I/O Program Office, presented the internal components of the technology under a microscope and the delivery of data through an oscilloscope.<sup>[21]</sup> The technology was described as having an initial speed of 10 Gbit/s over plastic optical cables, alongside promising a final speed of 100 Gbit/s.<sup>[22]</sup> At the show, Intel announced Light Peak-equipped systems would begin to appear in 2010, and posted a YouTube video showing Light Peak-connected HD cameras, laptops, docking stations, and HD monitors.<sup>[23]</sup>

On May 4, 2010, in Brussels, Intel demonstrated a laptop with a Light Peak connector, indicating that the technology had shrunk enough to fit inside such a device, and had the laptop send two simultaneous HD video streams down the connection, indicating that at least some fraction of the software/firmware stacks and protocols were functional. At the same demonstration, Intel officials stated they expected hardware manufacturing to begin around the end of 2010.<sup>[24]</sup>

In September 2010, some early commercial prototypes from manufacturers were demonstrated at the Intel Developer Forum 2010.<sup>[25]</sup>

### Thunderbolt 1 (2011)

CNET's Brooke Crothers said it was rumored that the early-2011 MacBook Pro update would include some sort of new data port, and he speculated it would be Light Peak (Thunderbolt).<sup>[26]</sup> At the time, there were no details on the physical implementation, and mock-ups appeared showing a system similar to the earlier Intel demos that utilizes a combined USB/Light Peak port.<sup>[27]</sup> Shortly before the release of the new machines, the USB Implementers Forum (USB-IF) announced it would not allow such a combination port, and that USB was not open to modification in that way.

Other implementations of the technology began in 2012, with desktop boards offering the interconnection now available.<sup>[28]</sup>

Apple stated in February 2011 that the port was based on Mini DisplayPort, not USB. As the system was described, Intel's solution to the display connection problem became clear: Thunderbolt controllers multiplex data from existing DP systems with data from the PCIe port into a single cable. Older displays using DP 1.1a or earlier must be located at the end of a Thunderbolt device chain, but native displays can be anywhere along the line.<sup>[12]</sup> Thunderbolt devices can go anywhere on the chain. In that respect, Thunderbolt shares a relationship with the older ACCESS.bus system, which used the display connector to support a low-speed bus.

Apple states that up to six daisy-chained peripherals are supported per Thunderbolt port<sup>[29]</sup> and that the display should be attached at the end of the chain if it does not support daisy-chaining.

In February 2011, Apple introduced MacBook Pro (13-inch, Early 2011),<sup>[30]</sup> MacBook Pro (15-inch, Early 2011),<sup>[31]</sup> and MacBook Pro (17-inch, Early 2011)<sup>[32]</sup> featuring one Thunderbolt port. In May 2011, Apple introduced the iMac (21.5-inch, Mid 2011),<sup>[33]</sup> featuring one Thunderbolt port, and the iMac (27-inch, Mid 2011),<sup>[34]</sup> featuring two Thunderbolt ports. In July 2011, Apple introduced Mac Mini (Mid 2011),<sup>[35]</sup> MacBook Air (11-inch, Mid 2011),<sup>[36]</sup> MacBook Air (13-inch, Mid 2011),<sup>[37]</sup> and Apple Thunderbolt Display,<sup>[38]</sup> featuring one Thunderbolt port for daisy-chaining or other devices.

In May 2011, Apple announced a new line of iMacs that includes the Thunderbolt interface.<sup>[39]</sup>

The Thunderbolt port on the new Macs is in the same location relative to other ports and maintains the same physical dimensions and pinout as the prior Mini DisplayPort connector. The main visible difference on Thunderbolt-equipped Macs is a Thunderbolt symbol next to the port.<sup>[11]</sup>

The DisplayPort standard is partially compatible with Thunderbolt, as the two share Apple's physically compatible Mini DisplayPort connector. The target display mode of iMacs requires a Thunderbolt cable to accept a video-in signal from another Thunderbolt-capable computer.<sup>[40]</sup> A DP monitor must be the last (or only) device in a chain of Thunderbolt devices.

Intel announced it would release a developer kit in the second quarter of 2011,<sup>[41]</sup> while manufacturers of hardware development equipment have indicated they will add support for testing and development of Thunderbolt devices.<sup>[42]</sup> The developer kit is being provided only on request.<sup>[43]</sup>

In July 2011, Sony released its Vaio Z21 line of notebook computers that had a "Power Media Dock" that uses optical Thunderbolt (Light Peak) to connect to an external graphics card using a combination port that behaves like USB electrically, but that also includes the optical interconnect required for Thunderbolt.

Thunderbolt 1 ran at 10 Gbit/s, making it faster than USB at the time.<sup>[44]</sup>

### Thunderbolt 2 (2013)

In June 2013, Intel announced that the next version of Thunderbolt, based on the controller code-named "Falcon Ridge" (running at 20 Gbit/s), is officially named "Thunderbolt 2" and entered production in 2013.<sup>[45]</sup> The data rate of 20 Gbit/s is made possible by joining the two existing 10 Gbit/s-channels, which does not change the maximum bandwidth, but makes its usage more flexible.

In June 2013, Apple announced the Mac Pro (Late 2013)<sup>[46]</sup> featuring six Thunderbolt 2 ports. In October 2013, Apple announced MacBook Pro (Retina, 13-inch, Late 2013),<sup>[47]</sup> and MacBook Pro (Retina, 15-inch, Late 2013)<sup>[48]</sup> featuring two Thunderbolt 2 ports. In October 2014, Apple announced Mac Mini (Late 2014),<sup>[49]</sup> and iMac (Retina 5K, 27-inch, Late 2014)<sup>[50]</sup> featuring two Thunderbolt 2 ports. In March 2015, Apple announced MacBook Air (11-inch, Early 2015),<sup>[51]</sup> and MacBook Air (13-inch, Early 2015)<sup>[52]</sup> featuring one Thunderbolt 2 port.

At the physical level, the bandwidth of Thunderbolt 1 is identical to that of Thunderbolt 2, which means Thunderbolt 1 cabling is compatible with Thunderbolt 2 interfaces. At the logical level, Thunderbolt 2 enables channel aggregation, whereby the two previously separate 10 Gbit/s channels can be combined into a single logical 20 Gbit/s channel.<sup>[53]</sup>

Intel says Thunderbolt 2 will be able to transfer a 4K video while simultaneously displaying it on a discrete monitor.<sup>[54]</sup>

Thunderbolt 2 incorporates DisplayPort 1.2 support, which allows for video streaming to a single 4K video monitor or dual QHD monitors. Thunderbolt 2 is backward compatible, which means that all Thunderbolt cables and connectors are compatible with Thunderbolt 1.

The first Thunderbolt 2 product for the consumer market was Asus's Z87-Deluxe/Quad motherboard, announced on August 19, 2013,<sup>[55]</sup> and the first system released with Thunderbolt 2 was Apple's late 2013 Retina MacBook Pro, on October 22, 2013.<sup>[56]</sup>

### Thunderbolt 3 (2015)

Thunderbolt 3, 4, or 5 ports

The USB Full-Featured Type‑C (USB‑C) plug, the plug for Thunderbolt 3, 4, and 5

Thunderbolt 3 is a hardware interface developed by Intel.<sup>[57]</sup> It shares USB-C connectors with USB, supports USB 3.1 Gen 2,<sup>[58]</sup><sup>[59]</sup><sup>[60]</sup> and can require special active cables for maximum performance for cable lengths over 0.5 meters (1.5 feet). Compared to Thunderbolt 2, it doubles the bandwidth to 40 Gbit/s (5 GB/s). It allows up to four lanes of PCI Express 3.0 (32.4 Gbit/s) for general-purpose data transfer, and four lanes of DisplayPort 1.4 HBR3 (32.40 Gbit/s before 8/10 encoding removal, and 25.92 Gbit/s after) for video,<sup>[61]</sup> but the maximum combined data rate cannot exceed 40 Gbit/s; video data is prioritized and so uses all needed bandwidth, the remainder being available to PCIe. DP 1.2 support is mandatory, while DP 1.4 is optional. Other overheads are possible on PCIe data (1.5% of 128b/130b is also removed) and Thunderbolt 3 protocol (either optimise for speed or for latency), the last one gives only 21.6 Gbit/s to 25 Gbit/s.<sup>[citation needed ]</sup><sup>[62]</sup> Thunderbolt 3 uses 64b/66b encoding after that, which means the real rate is bigger than 40 Gbit/s, 2 times 20.625 Gbit/s.

Intel's Thunderbolt 3 controller (codenamed Alpine Ridge, or the new Titan Ridge) halves power consumption, and simultaneously drives two external 4K displays at 60 Hz (or a single external 4K display at 120 Hz, or a 5K display at 60 Hz when using Apple's implementation for the late-2016 MacBook Pros) instead of just the single display previous controllers can drive. The new controller supports PCIe 3.0 and other protocols, including DisplayPort 1.2 (allowing for 4K resolutions at 60 Hz).<sup>[63]</sup> Thunderbolt 3 has up to 15 watts of power delivery on copper cables and no power delivery capability on optical cables. Using USB-C on copper cables, it can incorporate USB power delivery, allowing the ports to source or sink up to 100 watts of power. This eliminates the need for a separate power supply from some devices. Thunderbolt 3 allows backwards compatibility with the first two versions by the use of adapters or transitional cables.<sup>[64]</sup><sup>[65]</sup><sup>[66]</sup>

Intel offers three varieties for each of the controllers:<sup>[67]</sup>

- Double Port (DP) uses a PCIe 3.0 ×4 link to provide two Thunderbolt 3 ports (DSL6540, JHL6540, JHL7540)
- Single Port (SP) uses a PCIe 3.0 ×4 link to provide one Thunderbolt 3 port (DSL6340, JHL6340, JHL7340)
- Low Power (LP) uses a PCIe 3.0 ×2 link to provide one Thunderbolt 3 port (JHL6240).

This follows previous practice, where higher-end devices such as the second-generation Mac Pro, iMac, Retina MacBook Pro, and Mac Mini use two-port controllers; while lower-end, lower-power devices, like the MacBook Air, use the one-port version.

Support was added to Intel's Skylake architecture chipsets, shipping during late 2015 into early 2016.<sup>[64]</sup><sup>[65]</sup><sup>[66]</sup>

Devices with Thunderbolt 3 ports began shipping at the beginning of December 2015, including notebooks running Microsoft Windows (from Acer, Asus, Clevo, HP, Dell, Dell Alienware, Lenovo, MSI, Razer, and Sony), as well as motherboards (from Gigabyte Technology), and a 0.5 m Thunderbolt 3 passive USB-C cable (from Lintes Technology).<sup>[68]</sup>

In October 2016, Apple announced MacBook Pro (13-inch, 2016, 2 Thunderbolt 3 Ports),<sup>[69]</sup> which, as the name indicates, features two Thunderbolt 3 ports, MacBook Pro (13-inch, 2016, 4 Thunderbolt 3 Ports),<sup>[70]</sup> and MacBook Pro (15-inch, 2016),<sup>[71]</sup> which features four Thunderbolt 3 ports. In June 2017, Apple announced iMac (21.5-inch, 2017),<sup>[72]</sup> iMac (Retina 4K, 21.5-inch, 2017),<sup>[73]</sup> iMac (Retina 5K, 27-inch, 2017)<sup>[74]</sup> which feature two Thunderbolt 3 ports, as well as the iMac Pro,<sup>[75]</sup> which featured four Thunderbolt 3 ports and was released in December 2017. In October 2018, Apple announced MacBook Air (Retina, 13-inch, 2018),<sup>[76]</sup> featuring 2 Thunderbolt 3 ports and Mac mini (2018)<sup>[77]</sup> featuring four Thunderbolt 3 ports. In June 2019, Apple unveiled Mac Pro (2019)<sup>[78]</sup> and Mac Pro (Rack, 2019)<sup>[79]</sup> featuring up to twelve Thunderbolt 3 ports, and Pro Display XDR,<sup>[80]</sup> which features one Thunderbolt 3 port, both released in December 2019. In March 2022, Apple released Studio Display<sup>[81]</sup> featuring one Thunderbolt 3 port.

On January 8, 2018, Intel announced a product refresh (codenamed Titan Ridge) with "enhanced robustness" and support for DisplayPort 1.4. Intel offers a single-port (JHL7340) and double-port (JHL7540) version of this host controller and a peripheral controller supporting two Thunderbolt 3 ports (JHL7440). The new peripheral controller can now act as a USB sink (compatible with regular USB-C ports).<sup>[82]</sup>

The Apple Pro Display XDR, which macOS allows to connect using two HBR3 connections to a Mac, doesn't support Display Stream Compression (DSC). That would be 51.84 Gbit/s, impossible for Thunderbolt 3, but it works because the two 3008×3384 10bpc 60 Hz 648.91 MHz signals of the XDR display only require 38.9 Gbit/s total, and Thunderbolt does not transmit the DisplayPort stuffing symbols used to fill the HBR3 bandwidth.

#### USB4 (2019)

The USB4 specification was released on August 29, 2019, by the USB Implementers Forum,<sup>[83]</sup> based on the Thunderbolt 3 protocol specification.<sup>[84]</sup>

It supports 40 Gbit/s (5 GB/s) throughput, is optionally compatible with Thunderbolt 3, and is backward compatible with USB 3.2 and USB 2.0.<sup>[85]</sup><sup>[86]</sup> The architecture defines a method to share a single high-speed link with multiple end device types dynamically that best serves the transfer of data by type and application.

USB4 supports DisplayPort 2.0 over its alternative mode.<sup>[87]</sup>

DisplayPort 2.0 can support higher than 8K resolution at 60 Hz losslessly due to new UHBR 10, 13.5, and 20 signaling standards (DSC 1.2 used in DisplayPort 1.4 for that resolution is not lossless) in 8 bit and 8K 60 Hz with 10 bit color and use up to 80 Gbit/s (effective bandwidth 77.37 Gbit/s), which is double the amount available to USB data, because (just as previously in DisplayPort 1.4) it sends almost all the data in one direction (to the monitor) and can thus use all four data lanes at once.<sup>[88]</sup> Resolutions up to 16K (15360×8640) 60 Hz display with 10-bit Y'CbCr 4:4:4 or RGB are possible.<sup>[89]</sup>

In November 2020, Apple announced MacBook Air (M1, 2020),<sup>[90]</sup> MacBook Pro (13-inch, M1, 2020),<sup>[91]</sup> and Mac mini (M1, 2020)<sup>[92]</sup> featuring USB4 ports.

##### USB4 PCIe Mode

USB4 makes the PCIe aspects of Thunderbolt "open source" – PCIe USB devices can be released without Thunderbolt certification. But notably, those devices will not be allowed to use Thunderbolt branding. However, Thunderbolt 4 devices use PCIe Mode with added certification labeling, and promoting backwards compatibility. This means multiple rival devices may use different brandings to accomplish the same task. USB4 PCIe devices can be backwards compatible with Thunderbolt 1–3, but this is not required. USB4 PCIe Mode is not an Alternate Mode, like DisplayPort Alternate Mode, and Microsoft requires devices with USB4 to include PCIe support in order to be WHQL/Windows certified PCs.<sup>[93]</sup><sup>[94]</sup><sup>[95]</sup><sup>[96]</sup><sup>[97]</sup>

### Thunderbolt 4 (2020)

Thunderbolt 4 was announced at CES 2020<sup>[98]</sup> and the final specification was released in July 2020.<sup>[99]</sup> The key differences between Thunderbolt 4 and Thunderbolt 3 are a minimum bandwidth requirement of 32 Gbit/s for PCIe link, support for dual 4K displays (DisplayPort 1.4),<sup>[100]</sup><sup>[101]</sup> and Intel VT-d-based direct memory access protection to prevent physical DMA attacks.

Another major improvement is that Thunderbolt 4 supports Thunderbolt Alternate Mode USB hubs ("Multi-port Accessory Architecture"), and not just daisy chaining.<sup>[3]</sup><sup>[4]</sup> Those hubs are backward compatible with Thunderbolt 3 devices and can be backward compatible with Thunderbolt 3 hosts (Titan Ridge only; with Alpine Ridge, the additional downstream ports get downgraded to USB 3).<sup>[102]</sup><sup>[103]</sup>

The maximum bandwidth remains at 40 Gbit/s, the same as Thunderbolt 3 and four times as fast as USB 3.2 Gen 2×1.<sup>[104]</sup><sup>[99]</sup> Supporting products began arriving in late 2020 and included Tiger Lake mobile processors for Intel Evo notebooks and 8000-series standalone Thunderbolt controllers (codenamed Goshen Ridge for devices and Maple Ridge for hosts). On desktop native Thunderbolt 4 was added in Intel Arrow Lake PCIe 4 lanes directly on the CPU, and by doing so removed data limitation of 25 Gbit/s, now all 40 Gbit/s could be used for data.

### Thunderbolt 5 (2023)

On September 12, 2023, Intel previewed Thunderbolt 5 (codenamed Barlow Ridge), aligned to the USB Implementers Forum's (USB-IF) USB4 2.0 specification. It provides symmetric bandwidth of 80 Gbit/s, e.g., for mass-storage devices, double that of Thunderbolt 4, and unidirectional bandwidth of 120 Gbit/s for displays (three times that of Thunderbolt 3 and 4), supporting dual 8K displays at 60 Hz. The minimum required bandwidth remains unchanged from Thunderbolt 4: 32 Gbit/s for the PCIe link.

The full specifications cover:

- Supporting the latest version of USB4 2.0 80 Gbit/s specification
- Doubling the total bandwidth of Thunderbolt 4 to 80 Gbit/s symmetric, or 120 Gbit/s in either direction and 40 the other, generally for video-intensive uses
- Support for DisplayPort 2.1
- Two times (64 G bit/s) the PCI Express data-throughput using PCI Express Gen. 4 × 4, for faster storage and external graphics
- Up to 240 W of charging power downstream
- Works with existing passive cables up to 1 m (3.3 ft) via PAM-3
- Compatible with previous versions of Thunderbolt, USB, and DisplayPort
- Supported by Intel's enabling and certification programs

Intel announced that computers and accessories compatible with Thunderbolt 5 will come out starting in 2024.<sup>[105]</sup>

In October 2024, Apple announced the Mac Mini (M4 Pro, 2024)<sup>[106]</sup> and the 14-inch and 16-inch MacBook Pro (M4 Pro/Max, 2024)<sup>[107]</sup> with three Thunderbolt 5 ports. In March 2025, Apple announced the release of the Mac Studio (M4 Max/M3 Ultra, 2025), with the Max model having four Thunderbolt 5/USB4 USB-C ports and the Ultra having six Thunderbolt 5/USB4 USB-C ports.<sup>[108]</sup> All these devices operate at up to 120Gbit/s in both Thunderbolt 5 or USB4 mode.<sup>[109]</sup>

### Royalty situation (2019–)

On May 24, 2017, Intel announced that Thunderbolt 3 would become a royalty-free standard to OEMs and chip manufacturers in 2018, as part of an effort to boost the adoption of the protocol.<sup>[110]</sup> The Thunderbolt 3 specification was later released to the USB-IF on March 4, 2019, making it royalty-free, to be used to form USB4.<sup>[84]</sup><sup>[111]</sup><sup>[112]</sup> Intel says it will retain control over the certification of all Thunderbolt 3 devices.<sup>[113]</sup> Intel also states it employs "mandatory certification for all Thunderbolt products".<sup>[114]</sup>

Before March 2019, there were no AMD chipsets or computers with Thunderbolt support released or announced due to the certification requirements (Intel did not certify non-Intel platforms). However, the YouTuber Wendell Wilson from Level1Techs was able to get Thunderbolt 3 support on an AMD computer with a Threadripper CPU and Titan Ridge add-in card working by modifying the firmware, indicating that the lack of Thunderbolt support on non-Intel systems is not due to any hardware limitations.<sup>[115]</sup><sup>[116]</sup> As of May 2019, it is possible to have Thunderbolt 3 support on AMD using add-in cards without any problems,<sup>[117]</sup> and motherboards like ASRock X570 Creator already have Thunderbolt 3 ports.<sup>[118]</sup>

In January 2020, Intel certified<sup>[119]</sup> ASRock X570 Phantom Gaming ITX/TB3, and now vendors are freely allowed to produce Thunderbolt controller silicon (even though those ASRock motherboards used Intel Titan Ridge).<sup>[120]</sup>

Asus currently<sup>[when?]</sup> supports Thunderbolt 3 on AMD with the add-in card Thunderboltex 3-TR, being compatible with AMD motherboards and Ryzen 3, 5 (56xx): ROG Strix B550-E Gaming, ROG Strix B550-F Gaming, Prime B550-PLUS, TUF Gaming B550-Plus.<sup>[121]</sup> The ASUS ProArt B550-Creator has 2 Thunderbolt 4 ports.<sup>[122]</sup>

GIGABYTE also has a pair of certified motherboards, B550 VISION D-P and B550 VISION D,<sup>[123]</sup><sup>[124]</sup> with an Intel Thunderbolt 3 controller.

## Copper vs. optical

Though Thunderbolt was originally conceived as an optical technology, Intel switched to copper-based electrical connections to reduce costs and to supply up to 10 watts of power to connected devices.<sup>[125]</sup>

In 2009, Intel officials said the company was "working on bundling the optical fiber with copper wire so Light Peak can be used to power devices plugged into the PC."<sup>[126]</sup> In 2010, Intel said the original intent was "to have one single connector technology" that would let "electrical USB 3.0 ... and piggyback on USB 3.0 or 4.0 DC power."<sup>[127]</sup> Light Peak aimed to make great strides in consumer-ready optical technology, by then having achieved "[connectors rated] for 7,000 insertions, which matches or exceeds other PC connections ... cables [that were tied] in multiple knots to make sure it didn't break and the loss is acceptable," and, "You can almost get two people pulling on it at once and it won't break the fibre." They predicted that "Light Peak" cables will be no more expensive than HDMI."<sup>[128]</sup>

In January 2011, Intel's David Perlmutter told Computerworld that initial Thunderbolt implementations would be based on copper wires.<sup>[127]</sup> "The copper came out very good, surprisingly better than what we thought," he said.<sup>[129]</sup> A major advantage of copper is its ability to carry power. The final Thunderbolt standard specifies 10 W DC on every port. See comparison section below.

Intel and industry partners are still developing optical Thunderbolt hardware and cables.<sup>[130]</sup> The optical fiber cables would run "tens of meters" but would not supply power, at least not initially.<sup>[12]</sup><sup>[131]</sup><sup>[132]</sup> The version from Corning contains four 80/125 μm VSDN (Very Short Distance Network) fibers to transport an infrared signal up to 190 m (600 ft).<sup>[133]</sup> The conversion of an electrical signal to optical is embedded into the cable itself, so the current MDP connector is forward-compatible. Eventually, Intel hopes for a purely optical transceiver assembly embedded in the PC.<sup>[132]</sup>

The first such optical Thunderbolt cable was introduced by Sumitomo Electric Industries in January 2013.<sup>[134]</sup> It is available in lengths of 10 m (30 ft), 20 m (70 ft), and 30 m (100 ft). However, those cables are retailed almost exclusively in Japan, and the price is 20 to 30 times that of copper Thunderbolt cables.

German company DeLock also released optical Thunderbolt cables in lengths of 10 m (30 ft), 20 m (70 ft), and 30 m (100 ft) in 2013, priced similarly to the Sumitomo ones, and retailed only in Germany.<sup>[135]</sup>

In September 2013, glass company Corning Inc. released the first range of optical Thunderbolt cables available in the Western marketplace, along with optical USB 3.0 cables, both under the brand name "Optical Cables".<sup>[18]</sup> Half the diameter and a fifth the mass of comparable copper Thunderbolt cables, they work with the 10 Gbit/s Thunderbolt protocol and the 20 Gbit/s Thunderbolt 2 protocol, and thus are able to work with all self-powered Thunderbolt devices (unlike copper cables, optical cables cannot provide power).<sup>[18]</sup> The cables extend the current 30 m (100 ft) maximum length offered by copper to a maximum of 60 m (200 ft).

Before 2020, there were no optical Thunderbolt 3 cables on the market. However, optical Thunderbolt 1 and 2 cables could be used at the time with Apple's Thunderbolt 3 (USB-C) to Thunderbolt 2 adapters on each end of the cable. This achieves connections up to the 60 m (200 ft) maximum offered by previous versions of the standard.<sup>[136]</sup>

In April 2019, Corning showed an optical Thunderbolt 3 cable at the 2019 NAB Show in Las Vegas.<sup>[137]</sup> Just over a year later, in September 2020, Corning released their optical Thunderbolt 3 cables in lengths of 5 m (20 ft), 10 m (30 ft), 15 m (50 ft), 25 m (80 ft), and 50 m (160 ft).<sup>[138]</sup> In the meantime, Taiwanese company Areca released optical Thunderbolt 3 cables in April 2020 in lengths of 10 m (30 ft), 20 m (70 ft), and 30 m (100 ft).<sup>[139]</sup>

Copper versions of Thunderbolt 4 cables offer full 40 Gbit/s speed and support backward compatibility with all versions of USB (up to USB4), DisplayPort Alternate Mode (DP 1.4 HBR3), and Thunderbolt 3. Released in early 2021, they were also to be available in three specified lengths: 0.2 m (0.66 ft), 0.8 m (2.6 ft), and 2 m (6.6 ft) – with many companies initially offering 0.8 m (2.6 ft) ones.

Copper Thunderbolt 4 cables up to 1.0 m (3.3 ft) are passive cables, while longer cables must integrate active signal conditioning circuitry. 2 m (6.6 ft) maximum is the length of active cables available from most brands, including CalDigit,<sup>[140]</sup> Cable Matters,<sup>[141]</sup> et al., while Apple are currently the only company that offers a 3 m (9.8 ft) active copper cable.

Optical Thunderbolt 4 cables were targeting lengths from ≈ 5 m (16 ft) to 50 m (160 ft),<sup>[142]</sup> although this may not happen, instead jumping to Thunderbolt 5 optical cables, sometime after the arrival of that standard in late 2024.

The 80 Gbit/s mode of USB4, used in Thunderbolt 5, uses three-level PAM3 instead of two-level NRZ encoding used by all older versions of Thunderbolt and USB. As a result, active (including optical) cables that have worked for previous generations will not allow this new speed to be achieved. Due to how the link is negotiated, Thunderbolt 3 cables will not work at all while Thunderbolt 4 cables will work at 40 Gbit/s speed.<sup>[143]</sup>

## Compatibility

### Before Thunderbolt 3

#### Peripheral devices

A multiple hard disk storage device that attaches to a computer through a Thunderbolt connection

The first Thunderbolt peripheral devices appeared in retail stores only in late 2011, following Apple's release of its first Thunderbolt-equipped computer in early 2011 with MacBook Pro, with the Pegasus R4 (4-drive) and Pegasus R6 (6-drive) RAID enclosures by Promise Technology aimed at the prosumer and professional market, initially offering up to 12 TB of storage, later increased to 32 TB in the Pegasus R8 (8-drive). Sales of these units were hurt by the 2011 floods in Thailand (who manufacture much of the world's supply of hard-drives) resulting in a cut to worldwide hard-drive production and a subsequent driving-up of storage costs, hence the retail price of these Promise units increased in response, contributing to a slower take-up of the devices.

It also took some time for other storage manufacturers to release products: most were smaller devices aimed at the professional market, and focused on speed rather than high capacity. Many storage devices were under a terabyte in size, with some featuring SSDs for faster external-data access rather than standard hard-drives.

Other companies have offered interface products that can route multiple older, usually slower, connections through a single Thunderbolt port. In July 2011, Apple released its Apple Thunderbolt Display, whose Gigabit Ethernet and other older connector types made it the first hub of its type. Later, companies such as Belkin, CalDigit, Other World Computing, Matrox, StarTech, and Elgato have all released Thunderbolt docks.

As of late 2012, few other storage devices with capacities of ten terabytes or more had appeared. Exceptions included Sonnet Technologies' highly priced professional units, and Drobo's four- and five-drive enclosures, the latter featuring their own BeyondRAID proprietary data-handling system.

Backwards compatibility with non-Thunderbolt-equipped computers was a problem, as most storage devices featured only two Thunderbolt ports, for daisy-chaining up to six devices from each one. In mid-2012, LaCie, Drobo, and other device makers started to swap out one of the two Thunderbolt ports for a USB 3.0 connection on some of their low-to-mid end products. Later models had the USB 3.0 added in addition to the two Thunderbolt ports, including those from LaCie on their 2big range.

#### Apple devices before Thunderbolt 3

Apple released its first Thunderbolt-equipped computer in early 2011 with MacBook Pro, and have continued to immediately update their devices with newer generations of Thunderbolt as soon as available.

List of Apple devices featuring Thunderbolt ports:<sup>[144]</sup>

- MacBook Pro (Retina, 13-inch, Late 2012 to Early 2013)
- MacBook Pro (Retina, 15-inch, Mid 2012 to Early 2013)
- MacBook Pro (17-inch, Early 2011 to Late 2011)
- MacBook Pro (15-inch, Early 2011 to Mid 2012)
- MacBook Pro (13-inch, Early 2011 to Mid 2012)
- MacBook Air (13-inch, Mid 2011 to Early 2014)
- MacBook Air (11-inch, Mid 2011 to Early 2014)
- Mac Mini (Mid 2011 to Late 2012)
- iMac (27-inch, Mid 2011 to Late 2013)
- iMac (21.5-inch, Mid 2011 to Mid 2014)

The late 2013 Retina MacBook Pro was the first product to have Thunderbolt 2 ports, following which manufacturers started to update their model offerings to those featuring the newer, faster, 20 Gbit/s connection throughout 2014.<sup>[145]</sup> Again, among the first was Promise Technology, who released updated Pegasus 2 versions of their R4 and R6 models along with an even larger R8 (8-drive) RAID unit, offering up to 32 TBs of storage. Later, other brands similarly introduced high capacity models with the newer connection type, including SanDisk Professional (with their G-RAID Studio models offering up to 24 TB) and LaCie (with their 5big, and rack mounted 8big models, offering up to 48 TB). LaCie also offering updated designed versions of their 2big mainstream consumer models, up to 12 TB, using new 6 TB hard-drives.

List of Apple devices featuring Thunderbolt 2 ports:<sup>[144]</sup>

- MacBook Pro (Retina, 15-inch, Late 2013 to Mid 2015)
- MacBook Pro (Retina, 13-inch, Late 2013 to Early 2015)
- MacBook Air (13-inch, Early 2015 to 2017)
- MacBook Air (11-inch, Early 2015)
- Mac Mini (Late 2014)
- iMac (Retina 4K, 21.5-inch, Late 2015)
- iMac (21.5-inch, Late 2015)
- iMac (Retina 5K, 27-inch, Late 2014 to Late 2015)
- Mac Pro (Late 2013)

### After Thunderbolt 3

Although Thunderbolt initially had poor hardware support outside of Apple devices, and had been relegated to a niche gadget port, adoption of Thunderbolt 3, which uses the USB-C connector standard, meant wider market acceptance, especially as it later became part of the USB4 standard. 

Thunderbolt 3 was introduced in late 2015, with several motherboard manufacturers and OEM laptop manufacturers including Thunderbolt 3 with their products. Gigabyte and MSI, large computer component manufacturers, entered the market for the first time with Thunderbolt 3 compatible components.<sup>[146]</sup><sup>[147]</sup>

Dell was the first to include Thunderbolt 3 ports in laptops with their XPS Series and their Dell Alienware range.<sup>[148]</sup>

Details on compatibility are available from the Thunderbolt Technology Community Web site.<sup>[6]</sup>

A single Thunderbolt 3 or later port provides data transfer, support for two 4K 60 Hz displays, and quick notebook charging up to 100W with a single cable. Any Thunderbolt or USB dock can connect to a Thunderbolt 3 computer. USB devices can be connected to a Thunderbolt 3 or later port. DisplayPort and Mini DisplayPort devices are supported.

Some limited functionality may be available if a Thunderbolt device is connected to an ordinary USB-C port; this is implementation-dependent, and not guaranteed.

#### Peripherals since Thunderbolt 3

Several vendors such as Dell, HP Inc, Lenovo have released docks for their devices offering power button capabilities so that laptops can be powered on even if lid is closed and device power button is not accessible. Some docks are equipped with two distinct NICs, each supporting a different bus HP Thunderbolt G4 Dock specifications ThinkPad Universal Thunderbolt 4 Dock. One of the NICs uses a USB interface for compatibility while the other NIC uses a PCIe interface for higher performance. The USB NIC supports 1Gbit/s Ethernet while the PCIe NIC supports 2.5Gbit/s Ethernet. When the dock is connected to a Thunderbolt/USB4 port the PCIe NIC is activated. When the dock is connected to a non Thunderbolt USB port the USB NIC is activated. This does not apply to Lenovo ThinkPad Universal Thunderbolt 4 Dock (40B0) since the vendor will keep the PCIe NIC disabled if the PC is based on a non vPro Intel CPU or an AMD CPU. This is not mandated by some hardware limitation, it is purely a marketing decision. In contrast, the HP Thunderbolt G4 dock will activate the PCIe NIC on all Thunderbolt/USB4 capable PCs based on Intel or AMD CPUs.

#### Backwards compatibility

The signaling for thunderbolt 1 and 2 devices are electrically compatible with Thunderbolt 3/4/5 ports. As a result, TB1/2 devices only require a passive adapter to connect to a later-version port if the device does not use bus power. Thunderbolt 3 devices can also be used with Thunderbolt 1 or 2 hosts using an adapter.<sup>[149]</sup> Apple makes an adapter that works "bidirectionally".<sup>[150]</sup>

However, newer Intel firmware on Windows has disabled Thunderbolt 1 and 2 support due to security concerns; older firmware allowed their use. Apple provides backwards support for Thunderbolt 1 and 2 devices on their Thunderbolt 4-enabled systems.

Thunderbolt 4/5 ports supports Thunderbolt 3 devices. Thunderbolt 4/5 devices do not work with Thunderbolt 1/2 hosts even with an adapter. Thunderbolt 4/5 devices work with Thunderbolt 3 ports on Apple devices, but compatibility is not guaranteed on the Thunderbolt 3 ports on other devices due to a smaller subset of Thunderbolt 3 being implemented.<sup>[150]</sup>

#### Apple devices (since TB3)

Apple first included Thunderbolt 3 on Mac in 2016.

List of Apple devices featuring Thunderbolt 3 ports:<sup>[144]</sup>

- MacBook Pro (13-inch, Two Thunderbolt 3 ports, 2016 to 2020)
- MacBook Pro (13-inch, Four Thunderbolt 3 ports, 2016 to 2020)
- MacBook Pro (15-inch, 2016 to 2019)
- MacBook Pro (16-inch, 2019)
- MacBook Air (Retina, 13-inch, 2018 to 2020)
- iMac (Retina 5K, 27-inch, 2017 to 2020)
- iMac (Retina 4K, 21.5-inch, 2017 to 2019)
- iMac (21.5-inch, 2017)
- iMac Pro (2017)
- Mac Pro (2019 + Rack, 2019)
- Mac Mini (2018)
- Pro Display XDR (2019)
- Studio Display (2022)

List of Apple devices featuring Thunderbolt 3/USB4 ports include:<sup>[144]</sup>

- MacBook Pro (13-inch, M1, 2020 to M2, 2022)
- MacBook Pro (14-inch, M3, 2023)
- MacBook Air (13-inch, M1, 2020 to M3, 2024)
- MacBook Air (15-inch, M2, 2023 to M3, 2024)
- Mac Mini (M1, 2020)
- iMac (24-inch, M1, 2021 to M3, 2023)
- iPad Pro 11-inch (3rd generation, 2021 to 4th generation, 2022)
- iPad Pro 12.9-inch (5th generation, 2021 to 6th generation, 2022)
- iPad Pro 11‑inch (M4, 2024)
- iPad Pro 13‑inch (M4, 2024)
- iPad Pro 11‑inch (M5, 2025)
- iPad Pro 13‑inch (M5, 2025)

Apple started to include Thunderbolt 4 on some of their devices, starting in 2021 with the MacBook Pro.

List of Apple devices featuring Thunderbolt 4 ports include:<sup>[144]</sup>

- MacBook Pro (14-inch, M1 Pro/Max, 2021 to M3 Pro/Max, 2023)
- MacBook Pro (16-inch, M1 Pro/Max, 2021 to M3 Pro/Max, 2023)
- Mac Studio (2022 to 2023)
- Mac Mini (2023)
- Mac Pro (2023 + Rack, 2023)
- iMac (24-inch, M4, 2024)
- Mac Mini (M4, 2024)
- MacBook Pro (14-inch, M4, 2024)
- MacBook Air (13-inch, M4, 2025)
- MacBook Air (15-inch, M4, 2025)
- MacBook Pro (14-inch, M5, 2025)

Apple started to include Thunderbolt 5 on some of their devices, starting in 2024 with the Mac Mini (M4 Pro) and 14-inch/16-inch MacBook Pro (M4 Pro/Max).

List of Apple devices featuring Thunderbolt 5 ports include:

- Mac Mini (M4 Pro, 2024)
- MacBook Pro (14-inch, M4 Pro/Max, 2024)
- MacBook Pro (16-inch, M4 Pro/Max, 2024)
- Mac Studio (M3 Ultra/M4 Max, 2025)
- MacBook Pro (14-inch, M5 Pro/Max, 2026)
- MacBook Pro (16-inch, M5 Pro/Max, 2026)

## Security vulnerabilities

### Vulnerability to DMA attacks

Thunderbolt 3 – like many high-speed expansion buses, including PCI Express, PC Card, ExpressCard, FireWire, PCI, and PCI-X – is potentially vulnerable to a direct memory access (DMA) attack. If users extend the PCI Express bus (the most common high-speed expansion bus in systems as of 2018) with Thunderbolt, it allows very low-level access to the computer. An attacker could physically attach a malicious device, which, through its direct and unimpeded access to system memory and other devices, would be able to bypass almost all security measures of the operating system, allowing the attacker to read and write system memory, potentially exposing encryption keys or installing malware.<sup>[151]</sup> Such attacks have been demonstrated by modifying inexpensive commodity Thunderbolt hardware.<sup>[152]</sup><sup>[153]</sup> The IOMMU virtualization, if present, and configured by the BIOS and the operating system, can close a computer's vulnerability to DMA attacks,<sup>[152]</sup> but only if the IOMMU can block the DMA access of malicious device. As of 2019, the major OS vendors had not taken into account the variety of ways in which a malicious device could take advantage of complex interactions between multiple emulated peripherals, exposing subtle bugs and vulnerabilities.<sup>[154]</sup> Some motherboard and UEFI implementations offer Kernel DMA Protection. Intel VT-d-based direct memory access (DMA) protection is a mandatory requirement for Thunderbolt 4 Host Certification.<sup>[155]</sup>

This vulnerability is not present when Thunderbolt is used as a system interconnection (IPoTB supported on OS X Mavericks), because the IP implementation runs on the underlying Thunderbolt low-latency packet-switching fabric, and the PCI Express protocol is not present on the cable. That means that if IPoTB networking is used between a group of computers, there is no threat of such DMA attack between them.<sup>[151]</sup><sup>[152]</sup><sup>[156]</sup><sup>[157]</sup>

### Vulnerability to Option ROM attacks

When a system with Thunderbolt boots, it loads and executes Option ROMs from attached devices. A malicious Option ROM can allow malware to execute before an operating system is started. It can then invade the kernel, log keystrokes, or steal encryption keys.<sup>[158]</sup> The ease of connecting Thunderbolt devices to portable computers makes them ideal for evil-maid attacks.<sup>[159]</sup>

Some systems load Option ROMs during firmware updates, allowing the malware in a Thunderbolt device's Option ROM to potentially overwrite the SPI flash ROM containing the system's boot firmware.<sup>[160]</sup><sup>[161]</sup> In February 2015, Apple issued a Security Update to Mac OS X to eliminate the vulnerability of loading Option ROMs during firmware updates, although the system is still vulnerable to Option ROM attacks during normal boots.<sup>[162]</sup>

Firmware-enforced boot security measures, such as UEFI Secure Boot (which specifies the enforcement of signatures or hash allowlists of Option ROMs) are designed to mitigate this kind of attack.

### Vulnerability to data exposure attacks (Thunderspy)

In May 2020, seven major security flaws were discovered in the Thunderbolt protocol, collectively named Thunderspy. They allow a malicious party to access all data stored in a computer, even if the device is locked, password-protected, and has an encrypted hard drive. These vulnerabilities affect all Thunderbolt 1, 2 and 3 ports.<sup>[153]</sup> The attack requires the computer to be in sleep mode and have a Thunderbolt controller with a writable firmware chip. A well-trained attacker with physical access to the computer (" evil maid") can perform the required steps in 5 minutes. With a malicious firmware, the attacker can covertly disable Thunderbolt security, clone device identities, and proceed to use DMA to extract data.<sup>[163]</sup> Thunderspy vulnerabilities can largely be mitigated using Kernel DMA Protection, along with traditional anti-intrusion hardware features.<sup>[164]</sup><sup>[165]</sup>

## Cables

Thunderbolt Ethernet adapter

In June 2011, Apple introduced the first Thunderbolt cable, a 2 m (6.6 ft), 10 Gbit/s, full-duplex, active cable costing US$49.<sup>[166]</sup>

In June 2012, Apple began selling a Thunderbolt-to- gigabit Ethernet adapter for US$29.<sup>[167]</sup> In the third quarter of 2012, other manufacturers started shipping Thunderbolt cables, including cables reaching the 3-meter (9.8-foot) length limit, while some storage-enclosure builders began bundling Thunderbolt cables with their devices, rather than making customers buy them separately, as had been standard practice.

In January 2013, Apple reduced the price of their 2 m (6.6 ft) cable to US$39 and added a half-meter cable for US$29.<sup>[168]</sup>

In Thunderbolt 3's introduction, Intel announced passive USB-C cables would connect Thunderbolt devices at speeds greater than USB 3.1 (though less than active Thunderbolt cables), thereby eliminating the adoption barrier of Thunderbolt active cable costs.<sup>[169]</sup>

In mid-2016, copper Thunderbolt 3 cables became available at lengths up to 2 m (6.6 ft). However, 40 Gbit/s on copper required either active cables, or short (initially 0.5 m (1.6 ft), later 0.8 m (3 ft)) passive cables. Passive copper cables exceeding 0.8 m (3 ft) are limited to 20 Gbit/s. Despite that limit, passive cables provide USB 3 (20 Gbit/s) backward compatibility, while active cables support only USB 2.0 (480 Mbit/s). In April 2020, optical Thunderbolt 3 cables debuted (see Copper vs. optical).

Copper versions of Thunderbolt 4 cables offer full 40 Gbit/s speed and backward compatibility with all versions of USB (up to USB4), DisplayPort Alternate Mode (DP 1.4 HBR3), and Thunderbolt 3. Released in early 2021, they are also all to be available in three specified lengths: 0.2 m (0.66 ft), 0.8 m (2.6 ft), and 2 m (6.6 ft) – with many companies initially offering 0.8 m (2.6 ft) lengths. Copper Thunderbolt 4 cables up to 1 m (3.3 ft) are passive cables, while longer cables must integrate active signal conditioning circuitry. Apple are currently the only company that offers a 3 m (9.8 ft) copper cable, whilst other companies maximum length of copper cables are 2 m (6.6 ft). Optical Thunderbolt 4 cables were targeting lengths from ≈ 5 m (16 ft) to 50 m (160 ft),<sup>[142]</sup> although this may not happen, instead jumping to Thunderbolt 5 optical cables, sometime after the arrival of that standard in late 2024.

## Intel controllers

Intel Thunderbolt controllers

| Ver. | Model | Aimed | Ch. | Size (mm) | Power (W) | Family | Release date | Features |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1<sup>[170]</sup> | 82523EF | ? | 4 | 15 × 15 | 3.8 | Light Ridge | 2010 Q4 | |
| | 82523EFL | ? | | | 3.2 | | | |
| | DSL2510 | ? | 2 | | ? | Eagle Ridge | 2011 Q1 | |
| | DSL2310 | ? | | 8 × 9 | 1.85 | | | SFF |
| | DSL2210 | ? | 1 | 5 × 6 | 0.7 | Port Ridge | 2011 Q4 | Device only |
| | DSL3510H | ? | 4 | 12 × 12 | 3.4 | Cactus Ridge | — N/a | Cancelled |
| | DSL3510L | ? | | | 2.8 | | 2012 Q2 | |
| | DSL3310 | ? | 2 | | 2.1 | | | Host only |
| | DSL4510 | ? | 4 | | ? | Redwood Ridge | 2013 | |
| | DSL4410 | ? | 2 | 10 × 10 | ? | | | Host only |
| 2<sup>[171]</sup> | DSL5520 | ? | 4 | ? | ? | Falcon Ridge | 2013 Q3 | 20 Gbit/s speed, DisplayPort 1.2 |
| | DSL5320 | ? | 2 | ? | ? | | | |
| 3<sup>[172]</sup> | DSL6540 | ? | | 10.7 × 10.7 | 2.2 | Alpine Ridge<sup>[173]</sup> | 2015 Q4 | 40 Gbit/s, DisplayPort 1.2, PCIe 3.0, HDMI 2.0 LSPCon (DP Protocol Converter), USB 3.1, 100 W (compatible with USB Power Delivery)<sup>[174]</sup><sup>[175]</sup> |
| | DSL6340 | ? | 1 | | 1.7 | | 2015 Q1 | 40 Gbit/s speed, DisplayPort 1.2 |
| | JHL6240 | Computers/Peripheral | | | 1.2 | | 2016 Q2 | 40 Gbit/s speed, DisplayPort 1.2, lead-free |
| | JHL6340 | Computers/Peripheral | | | 1.7 | | | |
| | JHL6540 | Computers/Peripheral | 2 | | 2.2 | | | |
| | JHL7340 | Computers | 1 | | 1.9 | Titan Ridge | 2018 Q1 | 40 Gbit/s speed, DisplayPort 1.4 |
| | JHL7540 | Computers | 2 | | 2.4 | | | |
| | JHL7440 | Peripheral | | | 2.4 | | 2018 Q1 | 40 Gbit/s speed, DisplayPort 1.4, optional USB-C port compatibility, backwards compatibility when a Thunderbolt 3 docking station is connected to a non-Thunderbolt 3 computer |
| 4<sup>[176]</sup> | JHL8140<sup>[177]</sup> | Peripheral | 1 | ? | 2.0 | Hoover Ridge | 2021 Q1? | TB4/USB4 endpoint, three downstream USB‑C ports, two DisplayPort-out adapters, USB 3 hub, compatible with Thunderbolt 3. Essentially Goshen Ridge without downstream Thunderbolt or USB4 support. |
| | JHL8340 | Computers | 1 | 10.7 × 10.7 | ? | Maple Ridge | 2020 Q4 | 40 Gbit/s speed, USB4 compliant |
| | JHL8540 | Computers | 2 | | ? | | 2020 Q4 | |
| | JHL8440 | Peripheral | 4 | | ? | Goshen Ridge | 2020 Q3 | 40 Gbit/s speed, USB4 compliant (peripheral only), with four Thunderbolt 4 ports for branching hub topology. Tunnelling of DisplayPort 1.4, USB 3 (10 Gbit/s), PCIe (32 Gbit/s). Has PCIe 3.0 × 1 and USB 3 (10 Gbit/s) native interfaces |
| | JHL9540 | Computers | 2 | 13 × 13 | 3.25–4 | Barlow Ridge | 2024 Q3 | 40 Gbit/s speed, USB4 v2, three DisplayPort 2.1,<sup>[a]</sup> PCIe Gen 4 × 4 |
| | JHL9440 | Peripheral | 4 | ? | ? | | | |
| 5<sup>[178]</sup> | JHL9580 | Computers | 2 | 13 × 13 | 3.25–4 | | | 80 Gbit/s speed (also 120 ⇄ 40 Gbit/s: asymmetric), USB4 v2, three DisplayPort 2.1,<sup>[a]</sup> PCIe Gen 4 × 4 |
| | JHL9480 | Peripheral | 4 | ? | ? | | | |
| Sources:<sup>[179]</sup> | | | | | | | | |

1. 1 2 All speeds up to HBR3 plus UHBR10 and UHBR20. No support for UHBR13.5.

## References

1. 1 2"Apple Updates MacBook Pro with Next Generation Processors, Graphics & Thunderbolt I/O Technology" (Press release). Apple. February 24, 2011. Archived from the original on July 10, 2011. Retrieved August 17, 2011.
2. 1 2 3 4 5"Thunderbolt – Technology Brief". Intel. Retrieved October 1, 2012.
3. 1 2"OWC Thunderbolt Hub". Retrieved November 19, 2020.
4. 1 2"Thunderbolt 4 Press deck" (PDF). Thunderbolt technology. Retrieved November 19, 2020.
5. 1 2"Thunderbolt Device Driver Programming Guide". Apple. Retrieved December 21, 2011.
6. 1 2"Frequently Asked Questions (FAQs)". Thunderbolt Technology Community. Retrieved January 14, 2024.
7. ↑ Shamah, David. "Thunderbolt 3: How USB cooperation could lead to 100 million connected computers soon". ZDNet. Retrieved August 26, 2021.
8. ↑ Shah, Agam (June 6, 2013). "Intel shows 'world's fastest thumb drive'". Computerworld. Retrieved August 26, 2021.
9. ↑ Frakes, Dan (February 24, 2011). "What you need to know about Thunderbolt". MacWorld. Retrieved April 17, 2019.
10. ↑ Cunningham, Andrew. "USB 3.1 and Type-C: The only stuff at CES that everyone is going to use". Ars Technica.
11. 1 2 3 Foresman, Chris (February 24, 2011). "Thunderbolt smokes USB, FireWire with 10 Gb/s throughput". Ars Technica. Condé Nast Digital. Retrieved February 24, 2011.
12. 1 2 3 Dilger, Daniel Eran (February 24, 2011). "Intel details Thunderbolt, says Apple has a full year's head start". AppleInsider. Retrieved February 25, 2011.
13. ↑ Nilsson, LG (February 25, 2011). "Intel announces Thunderbolt". VR-Zone. VR Media. Archived from the original on February 26, 2011. Retrieved February 27, 2011.
14. ↑"Light Peak: Overview" (PDF). Intel. Retrieved June 29, 2011.
15. ↑"White Paper: The 50G Silicon Photonics Link" (PDF). Intel. Retrieved June 29, 2011.
16. ↑"Thunderbolt trademark rights will be transferred from Apple to Intel". AppleInsider. May 20, 2011. Retrieved June 16, 2013.
17. ↑"Sumitomo Electric Starts Selling Optical Thunderbolt Cable at Amazon Online". Global Sei.
18. 1 2 3"Optical Cables by Corning launched as the first Thunderbolt all-optical fiber cables". Corning. September 11, 2013. Retrieved September 22, 2013.
19. ↑ Patel, Nilay (September 24, 2009). "Video: Intel's Light Peak running an HD display while transferring files... on a hackintosh". Engadget. AOL. Retrieved February 25, 2011.
20. ↑ Ziller, Jason (January 26, 2010). Intel Light Peak Interconnect Technology Update (YouTube). Intel. Event occurs at 1:20. Archived from the original on March 23, 2011. Retrieved February 23, 2011.
21. ↑ Light Peak to Connect Consumer Devices at Record Speed on YouTube
22. ↑"Light Peak to succeed USB 3.0". UK: The Register. April 15, 2010.
23. ↑ Shiels, Maggie (September 25, 2009). "Future is TV-shaped, says Intel". BBC News. Retrieved September 27, 2009.
24. ↑ Collins, Barry (May 4, 2010). "Intel shows off first Light Peak laptop". PC Pro. Dennis Publishing. Archived from the original on June 17, 2013. Retrieved May 5, 2010.
25. ↑ Hollister, Sean (September 14, 2010). "Intel's Light Peak optical interconnect shrinks slightly, LaCie, WD, Compal and Avid begin prototyping". Engadget. AOL. Retrieved November 28, 2010.
26. ↑ Crothers, Brooke (February 19, 2011). "New high-speed connection tech due from Apple". CNet News. CBS Interactive. Retrieved February 25, 2011.
27. ↑ Kim, Arnold (February 19, 2011). "Apple to Introduce Light Peak (High Speed Connection Technology) Soon?". MacRumors. Retrieved February 25, 2011.
28. ↑ Smith, Mat (May 21, 2012). "ASUS and MSI launch Thunderbolt motherboards, tie for first place". Engadget.
29. ↑"Thunderbolt: Next-Generation high-speed I/O technology". Apple. February 24, 2011. Archived from the original on February 26, 2011. Retrieved February 25, 2011.
30. ↑"MacBook Pro (13-inch, Early 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
31. ↑"MacBook Pro (15-inch, Early 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
32. ↑"MacBook Pro (17-inch, Early 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
33. ↑"iMac (21.5-inch, Mid 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
34. ↑"iMac (27-inch, Mid 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
35. ↑"Mac mini (Mid 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
36. ↑"MacBook Air (11-inch, Mid 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
37. ↑"MacBook Air (13-inch, Mid 2011) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
38. ↑"Apple Thunderbolt Display – Technical Specifications". Apple Support. Retrieved June 12, 2025.
39. ↑"Apple Announces New iMac With Next Generation Quad-Core Processors, Graphics & Thunderbolt I/O Technology". Apple. Retrieved May 10, 2011.
40. ↑"iMac (Mid 2011): Target Display Mode does not accept video over a Mini DisplayPort cable". Apple. July 14, 2011. Retrieved July 17, 2011.
41. ↑ Shah, Agam (April 12, 2011). "Intel to Open up Thunderbolt Development This Quarter". PC World. PCWorld Communications. Retrieved April 13, 2011.
42. ↑ Holland, Colin (April 12, 2011). "LeCroy lines up armada for Thunderbolt testing". Retrieved April 18, 2011.
43. ↑"Registration required for developer information". Intel. Retrieved August 22, 2012.
44. ↑"Thunderbolt smokes USB, FireWire with 10Gbps throughput". February 24, 2011.
45. ↑"Video Creation Bolts Ahead – Intel's Thunderbolt 2 Doubles Bandwidth, Enabling 4K Video Transfer & Display". Intel. June 4, 2013.
46. ↑"Mac Pro (Late 2013) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
47. ↑"MacBook Pro (Retina, 13-inch, Late 2013) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
48. ↑"MacBook Pro (Retina, 15-inch, Late 2013) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
49. ↑"Mac mini (Late 2014) - Technical Specifications". Apple Support. Retrieved June 12, 2025.
50. ↑"iMac (Retina 5K, 27-inch, Late 2014) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
51. ↑"MacBook Air (11-inch, Early 2015) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
52. ↑"MacBook Air (13-inch, Early 2015) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
53. ↑ Apple (2013) "Thunderbolt". Apple. Retrieved February 4, 2014.
54. ↑"Video Creation Bolts Ahead – Intel's Thunderbolt 2 Doubles Bandwidth, Enabling 4K Video Transfer & Display". intel.com. Retrieved January 1, 2016.
55. ↑ Walton, Jarred (August 19, 2013). "ASUS Introduces Z87-Deluxe/Quad: World's First Thunderbolt 2 Certified Motherboard". AnandTech. Retrieved December 28, 2013.
56. ↑ Torres, Edwin (January 28, 2013) . MacRumors. Retrieved January 28, 2014.
57. ↑"Intel". Facebook.
58. ↑ Byrne, Seamus (June 2, 2015). "One port to rule them all: Thunderbolt 3 and USB Type-C join forces". CNET. Retrieved March 12, 2018.
59. ↑"Thunderbolt 3 is twice as fast and uses reversible USB Type-C". Engadget. June 2, 2015.
60. ↑"Thunderbolt 3 embraces USB Type-C connector, doubles bandwidth to 40Gbps". arstechnica.co.uk. June 2, 2015.
61. ↑"Intel® 7000 Series Thunderbolt™ 3 Controllers" (PDF). Intel.
62. ↑"Thunderbolt 3 Technology Brief" (PDF). Intel.
63. ↑"Thunderbolt 3 – The USB-C That Does It All". Thunderbolt Technology Community. Retrieved November 24, 2015.
64. 1 2"Leaked Info on Third-Generation Thunderbolt Points to 40Gbps Transfer Speeds". MacRumors. April 21, 2014. Retrieved November 19, 2014.
65. 1 2"Next-gen Thunderbolt details: 40Gbps, PCIe 3.0, HDMI 2.0, and 100W power delivery for single-cable PCs". Extreme Tech. April 22, 2014. Retrieved November 19, 2014.
66. 1 2"Next-gen Thunderbolt doubles speeds but changes the connector". Ars Technica. April 22, 2014. Retrieved November 19, 2014.
67. ↑"Day 1 of Thunderbolt peripheral training Q4 15 final v1.0" (PDF), Thunderbolt technology
68. ↑"Thunderbolt 3 devices". Thunderbolt Technology. January 2016. Retrieved January 9, 2016.
69. ↑"MacBook Pro (13-inch, 2016, Two Thunderbolt 3 ports) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
70. ↑"MacBook Pro (13-inch, 2016, Four Thunderbolt 3 ports) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
71. ↑"MacBook Pro (15-inch, 2016) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
72. ↑"iMac (21.5-inch, 2017) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
73. ↑"iMac (Retina 4K, 21.5-inch, 2017) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
74. ↑"iMac (Retina 5K, 27-inch, 2017) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
75. ↑"iMac Pro (2017) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
76. ↑"MacBook Air (Retina, 13-inch, 2018) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
77. ↑"Mac mini (2018) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
78. ↑"Mac Pro (2019) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
79. ↑"Mac Pro (Rack, 2019) – Technical Specifications". Apple Support. Retrieved June 12, 2025.
80. ↑"Pro Display XDR – Technical Specifications". Apple. Retrieved September 6, 2022.
81. ↑"Studio Display – Technical Specifications". Apple. Retrieved September 6, 2022.
82. ↑ Ziller, Jason. "New Intel Thunderbolt 3 controllers offer DisplayPort 1.4, and basic peripheral compatibility with USB-C computer ports". Thunderbolt Technology. Intel. Retrieved January 15, 2018.
83. ↑"USB Promoter Group USB4 Specification". USB implementers forum. August 29, 2019.
84. 1 2 Bright, Peter (March 4, 2019). "Thunderbolt 3 becomes USB4, as Intel's interconnect goes royalty-free". Ars Technica. Retrieved March 4, 2019.
85. ↑ Grunin, Lori (March 4, 2019). "USB4 marries Thunderbolt 3 for faster speeds and smarter transfers". CNET. Retrieved March 4, 2019.
86. ↑ Brant, Tom (March 4, 2019). "Thunderbolt 3 Merges With USB to Become USB4". PC Magazine. Retrieved March 4, 2019.
87. ↑"VESA Releases Updated DisplayPort Alt Mode Spec to Bring DisplayPort 2.0 Performance to USB4 and New USB Type-C® Devices". VESA - Interface Standards for The Display Industry. April 29, 2020. Retrieved November 22, 2021.
88. ↑ Smith, Ryan. "DisplayPort Alt Mode 2.0 Spec Released: Defining Alt Mode for USB4". www.anandtech.com. Archived from the original on April 30, 2020. Retrieved November 22, 2021.
89. ↑"VESA Releases Updated DisplayPort Alt Mode Spec to Bring DisplayPort 2.0 Performance to USB4 and New USB Type-C® Devices". VESA – Interface Standards for The Display Industry. April 29, 2020. Retrieved November 22, 2021.
90. ↑"MacBook Air (M1, 2020) – Technical Specifications". support.apple.com. Retrieved September 6, 2022.
91. ↑"MacBook Pro (13-inch, M1, 2020) – Technical Specifications". support.apple.com. Retrieved September 6, 2022.
92. ↑"Mac mini (M1, 2020) – Technical specifications". support.apple.com. Retrieved September 6, 2022.
93. ↑ USB type C system overview (PDF), USB
94. ↑"USB4 Systems PCIe Tunneling Support". Microsoft.
95. ↑"USB4 is Coming! Here is What You Need to Know". Black box.
96. ↑"DisplayPort Alt Mode 2.0 Spec Released: Defining Alt Mode for USB4". Anand tech. Archived from the original on April 30, 2020.
97. ↑"USB4 vs. USB C". Linux hint.
98. ↑ Owen, Malcolm (January 7, 2020). "Intel confirms Thunderbolt 4 on way with four-times USB 3 speed". Apple Insider. Retrieved January 7, 2020.
99. 1 2"Introducing Thunderbolt 4 universal cable connectivity for everyone", Intel Newsroom, Intel
100. ↑ Introducing Thunderbolt 4: Universal Cable Connectivity for Everyone. Intel. July 8, 2020
101. ↑"What is Thunderbolt 4?". Cable Matters.
102. ↑"Razer Thunderbolt 4 Dock". Retrieved February 5, 2021.
103. ↑"Sonnet Thunderbolt 4 Dock Compatibility" (PDF). Archived from the original (PDF) on February 19, 2021. Retrieved February 19, 2021.
104. ↑ S, Ganesh T. "Intel Teases Thunderbolt 4, Light on Details". Anandtech. Archived from the original on January 7, 2020. Retrieved May 16, 2020.
105. ↑"Intel Introduces Thunderbolt 5 Connectivity Standard". Intel. October 19, 2022. Retrieved September 12, 2023.
106. ↑"Apple's new Mac mini is more mighty, more mini, and built for Apple Intelligence". Apple Newsroom. Retrieved October 30, 2024.
107. ↑"New MacBook Pro features M4 family of chips and Apple Intelligence". Apple Newsroom. Retrieved October 30, 2024.
108. ↑"Apple Announces New Mac Studio With M4 Max and M3 Ultra Chips, Thunderbolt 5, and More". MacRumors. March 5, 2025. Retrieved March 30, 2025.
109. ↑"Mac Mini - Technical Specifications - Apple". Apple Inc. Retrieved March 30, 2025.
110. ↑"Intel has a grand plan to bring Thunderbolt 3 ports to every laptop". Techradar. May 24, 2017. Retrieved May 24, 2017.
111. ↑"USB Promoter Group Announces USB4 Specification" (PDF). USB. Retrieved July 7, 2019.
112. ↑"USB4 Specification". USB. Retrieved September 3, 2019.
113. ↑"The new USB4 spec promises a lot: Thunderbolt 3 support, 40Gbps bandwidth, and less confusion". PCWorld. March 5, 2019. Retrieved July 7, 2019.
114. ↑"Introducing Thunderbolt 4: Universal Cable Connectivity for Everyone". PCWorld. July 8, 2020. Retrieved July 11, 2020.
115. ↑"Where is Thunderbolt on Threadripper?! Here it is, but…", Level1Techs, July 29, 2018, archived from the original on November 3, 2021, retrieved February 20, 2019 – via You tube
116. ↑ Lilly, Paul (July 30, 2018). "Complex Threadripper hack gets Intel's Thunderbolt 3 working on AMD hardware". PC Gamer. Retrieved February 20, 2019.
117. ↑"Thunderbolt 3 AMD Threadripper 1950X + RTX 2080@32Gbps-TB3". eGPU.io. Retrieved May 26, 2019.
118. ↑"ASRock X570 Creator". Asrock. Retrieved November 9, 2019.
119. ↑"X570 Phantom Gaming–ITX/TB3". Thunderbolt Technology Community. Retrieved March 4, 2020.
120. ↑ Broekhuijsen, Niels (February 6, 2020). "Intel Finally Certified an AMD Thunderbolt Motherboard: Here's Why That Matters (Updated)". Tom's Hardware. Retrieved March 3, 2020.
121. ↑"THUNDERBOLTEX 3-TR｜Motherboards｜ASUS Global". www.asus.com. Retrieved July 21, 2022.
122. ↑"ProArt B550-CREATOR｜Motherboards｜ASUS Global". ASUS Global. Retrieved July 21, 2022.
123. ↑ B550 VISION D
124. ↑ B550 VISION D-P
125. ↑ Hachman, Mark (February 24, 2011). "Intel Thunderbolt Rollout Won't Be Lightning Fast". PC Mag. Ziff Davis. Retrieved February 26, 2011.
126. ↑ Shankland, Stephen (September 23, 2009). "Intel's Light Peak: One PC cable to rule them all". CNet News. CBS Interactive. Retrieved November 28, 2010.
127. 1 2 Crothers, Brooke (September 29, 2009). "Sources: 'Light Peak' technology not Apple idea". CNet News. CNet. Retrieved February 23, 2011.
128. ↑ Branscombe, Mary (August 5, 2010). "Intel Light Peak: a tech guide". ZDNet. Ziff Davis. Retrieved October 22, 2012.
129. ↑ Shah, Agam (January 8, 2011). "Intel says Light Peak interconnect technology is ready". Computerworld. International Data. Retrieved February 23, 2011.
130. ↑"IPtronics Develops Components for Light Peak Technology" (Press release). IPtronics. October 1, 2009. Retrieved April 5, 2011.
131. ↑ Clarke, Peter (October 1, 2009). "IPtronics, Avago chip in to Intel's optical interconnect". EE Times. Retrieved October 1, 2009.
132. 1 2 Metz, Cade (February 24, 2011). "Intel: 'PC makers took the light out of Light Peak'". The Register. Situation Publishing. Retrieved February 25, 2011.
133. ↑ Ziller, Jason (January 23, 2010). Light Peak to Connect Consumer Devices at Record Speed (YouTube). Intel. Event occurs at 1:13. Retrieved February 23, 2011.
134. ↑"Sumitomo Electric Starts Selling Optical Thunderbolt Cable at Amazon Online" (Press release). Global SEI. 2013. Retrieved June 16, 2013.
135. ↑"Delock Cable Thunderbolt optical male/male 30 m black". DeLock. Retrieved October 15, 2013.
136. ↑"PSA: For Thunderbolt 3 over distance; use *OPTICAL Thunderbolt 1/2 cables!*". Macrumors. March 28, 2018. Retrieved January 28, 2019.
137. ↑"Optical thunderbolt 3 cables from Corning. Up to 60m. #NAB2019 #NABShow". Twitter. Mat X. April 9, 2019. Retrieved June 11, 2019.
138. ↑"Corning's Optical Thunderbolt 3 Cables Now Available in Lengths From 5 to 50 Meters". Macrumors. September 30, 2020. Retrieved October 8, 2020.
139. ↑"Optical Thunderbolt 3 Cables Begin Rolling Out in Lengths Up to 50 Meters". Macrumors. March 26, 2020. Retrieved April 28, 2020.
140. ↑"Thunderbolt 4 / USB 4 Cable (2m) Active 40Gb/s, 100W, 20V, 5A". CalDigit.
141. ↑"Cable Matters Active Thunderbolt 4 Cable". Cable Matters.
142. 1 2"Intel Thunderbolt 4 announcement press deck" (PDF). Intel Thunderbolt. July 8, 2020. Retrieved April 23, 2021.
143. ↑"USB Type-C® Cable and Connector Specification Release 2.3 | USB-IF". usb.org. USB-IF. p. 261. Retrieved August 5, 2024.
144. 1 2 3 4 5"Identify the ports on your Mac". Apple Support. Retrieved September 6, 2022.
145. ↑ Butler, Stacey (November 7, 2023). "What Exactly Is Thunderbolt and How Is It Different From USB-C? • macReports". macReports. Retrieved November 8, 2023.
146. ↑"Gigabyte Unveils the Z170X-UD5 TH Thunderbolt 3 Certified Motherboard". September 4, 2015. Retrieved September 30, 2015.
147. ↑"MSI embraces Skylake and Thunderbolt 3.0 for new gaming laptops". Retrieved September 30, 2015.
148. ↑"New Alienware laptops pack Thunderbolt 3 and prettier screens, but oddly lack Skylake". Retrieved September 30, 2015.
149. ↑"Frequently Asked Questions about Thunderbolt 3 | Seagate US". Seagate.com.
150. 1 2 Larry, O. W. C. (November 21, 2024). "The Simple Guide to Thunderbolt Forwards and Backwards Compatibility". Rocket Yard.
151. 1 2 Graham, Robert (February 24, 2011). "Thunderbolt: Introducing a new way to hack Macs". Errata Security. Retrieved March 5, 2011.
152. 1 2 3 Sevinsky, Russ (August 1, 2013). Funderbolt: Adventures in Thunderbolt DMA Attacks (PDF). Black Hat Briefings. Las Vegas.
153. 1 2 Porter, Jon (May 11, 2020). "Thunderbolt flaw allows access to a PC's data in minutes". The Verge. Retrieved May 11, 2020.
154. ↑"Thunderclap: Exploring Vulnerabilities in Operating System IOMMU Protection via DMA from Untrustworthy Peripherals – NDSS Symposium". Retrieved January 21, 2020.
155. ↑"Thunderbolt 3 vs. Thunderbolt 4 Technology: What's the Difference?". Retrieved February 23, 2023.
156. ↑"Thunderbolt how it works". Intel. 2014. Archived from the original on October 29, 2014. Retrieved May 1, 2018.
157. ↑ Sevinsky, Russ (October 1, 2013). Black Hat USA 2013 – Funderbolt: Adventures in Thunderbolt DMA Attacks. Archived from the original on November 3, 2021. Retrieved July 16, 2014.
158. ↑ Heasman, John (2007). "Hacking the Extensible Firmware Interface" (PDF). Black Hat.
159. ↑ Snare (2012). "Mac EFI rootkits" (PDF). Black Hat.
160. ↑ Hudson, Trammell (December 27, 2014). "Thunderstrike: EFI firmware rootkits for MacBooks". Chaos Communication Congress.
161. ↑ US-CERT/NIST (January 30, 2015). "CVE-2014-4498: The Thunderstrike issue".
162. ↑"About the security content of OS X Yosemite v10.10.2 and Security Update 2015-001". Apple. February 4, 2015.
163. ↑ Ruytenberg, Björn (2020). "Thunderspy: When Lightning Strikes Thrice: Breaking Thunderbolt 3 Security". Thunderspy.io. Retrieved May 11, 2020.
164. ↑ Ruytenberg, Björn. "Thunderspy 2: Kernel DMA Protection for Unpatched Thunderbolt Systems".
165. ↑"Kernel DMA Protection (Windows 10) – Microsoft 365 Security". docs.microsoft.com.
166. ↑ Foresman, Chris (June 30, 2011). "The technology inside Apple's $50 Thunderbolt cable". Retrieved July 2, 2011.
167. ↑ van Beijnum, Iljitsch (June 20, 2012). "Hands-on: Apple's Thunderbolt Gigabit Ethernet adapter". Ars Technica.
168. ↑ Gurman, Mark (January 10, 2013). "Apple slashes price on Thunderbolt cable, releases additional shorter model". 9to5Mac.
169. ↑ Anthony, Sebastian (June 2, 2015). "Thunderbolt 3 embraces USB Type-C connector, doubles bandwidth to 40Gbps". Ars Technica UK.
170. ↑"Thunderbolt Controllers". intel.com.
171. ↑"Thunderbolt 2 Controllers". intel.com.
172. ↑"Thunderbolt 3 Controllers". intel.com.
173. ↑"Next-Gen Intel "Alpine Ridge" Thunderbolt Controller Detailed". techpowerup.com. April 21, 2014.
174. ↑"Intel 6000 Series Thunderbolt 3 Controllers" (PDF).
175. ↑"Alpine Ridge 頻寬可達 40Gb/s，新一代 Thunderbolt 晶片將具更多功能 – VR-Zone 中文版". vr-zone.com. April 19, 2014.
176. ↑"Thunderbolt 4 Controllers". intel.com.
177. ↑"Intel Hoover Ridge JHL8140 dock". September 11, 2023.
178. ↑"Thunderbolt 5 Controllers". intel.com.
179. ↑

- Nilsson, LG. "Intel cans 3.4W TDP Cactus Ridge Thunderbolt chip". VR-Zone. Archived from the original on March 25, 2012. Retrieved March 30, 2012.
- Nilsson, LG. "Thunderbolt roadmap unveiled, new features coming to Apple et al". VR-Zone. Archived from the original on May 7, 2012. Retrieved July 24, 2012.
- Chen, Monica (July 20, 2012). "Intel to release new Thunderbolt chip in 2Q13". Digitimes. Retrieved July 24, 2012.
- Nilsson, LG. "Intel finally shipping 2nd gen Thunderbolt controllers, just in time for new Macs". VR-Zone. Archived from the original on October 20, 2012. Retrieved August 14, 2012.
- Shimpi, Anand. "New Thunderbolt Controllers (DSL4510/4410) and Future 20 Gbps Falcon Ridge TB Controller Announced". AnandTech. Retrieved April 8, 2013.
- Verry, Tim (September 15, 2013). "IDF 2013: Products With 20Gbps Thunderbolt 2 Appear At IDF 2013". PC Perspective. Retrieved October 14, 2013.
- "Products (Formerly Falcon Ridge)". Intel. Archived from the original on October 14, 2013. Retrieved October 14, 2013.
- "New Intel Thunderbolt 3 controllers offer DisplayPort 1.4, and basic peripheral compatibility with USB-C computer ports".