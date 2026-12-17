来源：https://en.wikipedia.org/wiki/Qi_(standard)（抓取于 2026-12-17，上海时间）

Page image: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Wireless_Power_Consortium_logo.svg/960px-Wireless_Power_Consortium_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail

Qi (standard)

| Qi | |
| --- | --- |
| | |
| Status | Active |
| First published | 2010 |
| Latest version | 2.2.1 July 2025 |
| Organization | Wireless Power Consortium |
| Related standards | Ki (Cordless Kitchen) standard Medium Power standard |
| Domain | Inductive charging |
| License | Latest version and test specs: Proprietary. Previous versions: Open standard |
| Copyright | Logo and trademark |
| Website | chargewithqi.com |

Qi (/ tʃ iː/ CHEE) is an open standard for inductive charging developed by the Wireless Power Consortium. It allows compatible devices, such as smartphones, to receive power when placed on a Qi charger, which can be effective over distances up to 4 cm (1.6 in).<sup>[1]</sup> Devices that implement the optional Magnetic Power Profile, based on Apple's MagSafe wireless charging technology, using magnets for better device attachment and alignment to a charger may be labelled Qi2.<sup>[2]</sup>

Qi version 1.0 was released in 2010; by 2017, it had been incorporated into more than 200 models of smartphones, tablets, and other devices.<sup>[3]</sup> In December 2023, 351 manufacturers were working with the standard, including Apple, Asus, Google, Huawei, LG Electronics, Samsung, Xiaomi, and Sony.<sup>[4]</sup> The Qi specification version 2.2, released in April 2025, supports charging speeds of up to 25 watts and aims to improve compatibility across devices from various manufacturers.<sup>[5]</sup><sup>[6]</sup> The current version 2.2.1 released in July 2025 includes Qi2 25 W branding for the 25-watt charging mode.<sup>[7]</sup>

## Naming

The name of the Qi standard comes from the Mandarin qì (simplified Chinese: 气; traditional Chinese: 氣), meaning "life force" or "vital energy".<sup>[8]</sup><sup>[9]</sup>

## Design

Fig. 1-1

Devices that operate using the Qi standard rely on electromagnetic induction between planar coils. A Qi system consists of two types of devices – the Base Station, which is connected to a power source and provides inductive power, and Mobile Devices, which consume inductive power. The Base Station contains a power transmitter that comprises a transmitting coil that generates an oscillating magnetic field; the Mobile Device contains a power receiver holding a receiving coil. The magnetic field induces an alternating current in the receiving coil by Faraday's law of induction. Close spacing of the two coils ensures the inductive power transfer is efficient.<sup>[citation needed ]</sup>

Base Stations typically have a flat surface – referred to as the Interface Surface – on top of which a user can place one or more Mobile Devices. There are two methods for aligning the transmitting coil (part of the Base Station) and receiving coil (part of the Mobile Device) in order for a power transfer to happen. In the first concept – called guided positioning – a user must place the Mobile Device on a certain location of the Base Station's surface. For this purpose, the Mobile Device provides an alignment aid that is appropriate to its size, shape, and function. The second concept – referred to as free positioning – does not require the user to place the Mobile Device in direct alignment with the transmitting coil. There are several ways to achieve free positioning. In one example a bundle of transmitting coils is used to generate a magnetic field at the location of the receiving coil only. Another example uses mechanical means to move a single transmitting coil underneath the receiving coil. A third option is to use a technique called Multiple Cooperative Flux Generators.<sup>[10]</sup>

The power transmitter includes a power conversion unit and a communications and control unit. Figure 1-1 shows the transmitting coil (array) generating the magnetic field as part of the power conversion unit. The control and communications unit regulates the transferred power to the level that the power receiver requests. A Base Station may contain numerous transmitters, allowing for multiple Mobile Devices to be placed on the same Base Station to charge each of its batteries.<sup>[citation needed ]</sup>

A power receiver comprises a power pick-up unit, and a communications and control unit. A power pick-up unit typically contains a single receiving coil only. The mobile device it charges typically contains a single power receiver. The communications and control unit regulates the transferred power to the level that is appropriate for the device.<sup>[citation needed ]</sup>

### Transmitters

A reference Qi low-power transmitter has a coil of 20 turns (in two layers) in a flat coil, wound on a form with a 19 mm inner diameter and a 40 mm outer diameter, with a below-coil shield of soft iron at least 4 mm larger in diameter, which gives an inductance of 24 ± 1 microhenries. This coil is placed in a series resonant circuit that is driven by an H-bridge switching arrangement from the DC source. Power control is automatic and voltage is controllable in steps of 50 millivolts or less.<sup>[citation needed ]</sup>

In the device a proportional–integral–derivative controller is used to modulate the delivered power according to the primary cell voltage.<sup>[citation needed ]</sup>

Other Qi charge transmitters start their connections at 140 kHz, but can adjust to find a frequency to better match the distance between coils. Different Qi reference designs have different coil arrangements, including oval coil and multi-coil systems as well as more complex resonance networks with multiple inductors and capacitors. These designs allow operation at frequencies from 105 to 205 kHz and with maximum resonant circuit voltages as high as 200 volts.<sup>[citation needed ]</sup>

### Receivers

The Qi power receiver hardware reference design starts with a rectangular coil of wire 44 mm × 30 mm outside size, with 14 turns of wire, and with an above-coil magnetic shield.<sup>[citation needed ]</sup> Power output to the portable device is via a full-wave bridge; the power is typically filtered with a capacitor before delivery to the charge controller.<sup>[citation needed ]</sup> Other Qi power receivers use alternate resonance modulators, including switching a resistor or pair of resistors across the receiver resonator capacitor, both before and after the bridge rectifier.<sup>[citation needed ]</sup>

## Features and specifications

The bottom side of an LG WCP-300 Qi charging pad.

The Wireless Power Consortium (WPC) published the Qi low-power specification in August 2009.<sup>[11]</sup> The Qi specification can be downloaded freely after registration.<sup>[12]</sup> Under the Qi specification, "low power" inductive transfers deliver power below 5 W using inductive coupling between two planar coils. These coils are typically 5 mm apart but can be up to 40 mm and possibly further apart.<sup>[13]</sup> The Qi low-power specification has been renamed to the Qi Baseline Power Profile.<sup>[14]</sup>

Since the widespread adoption of USB-C in the mid-2010s, devices lacking built-in inductive coils have also been able to utilize Qi charging pads through external receiver adapters that plug directly into the device's USB-C port, converting induced current into standard wired power.<sup>[15]</sup>

An external Qi wireless charging USB receiver adapter (earlier Micro-USB variant shown).

 Regulation of the output voltage is provided by a digital control loop where the power receiver communicates with the power transmitter and requests more or less power. Communication is unidirectional from the power receiver to the power transmitter via backscatter modulation. In backscatter modulation, the power-receiver coil is loaded, changing the current draw at the power transmitter. These current changes are monitored and demodulated into the information required for the two devices to work together.<sup>[1]</sup>

Opened Nokia DT-900 Qi charger.

In 2011, the WPC began to extend the Qi specification to medium power.<sup>[16]</sup> As of 2019, the Medium Power standard currently delivers 30 to 65 W. It is expected to eventually support up to 200 W (typically used for portable power tools, robotic vacuum cleaners, drones and e-bikes).<sup>[17]</sup>

In 2015, the WPC also demonstrated a high-power specification, called "Ki", that will deliver up to 1 kW, allowing the powering of kitchen appliances among other high-power utilities.<sup>[12]</sup> In 2015, WPC introduced the Qi Extended Power Profile specification, which supports charging phones at up to 15 W. Phone companies that support this include LG, Sony, Xiaomi, and Sharp.<sup>[18]</sup><sup>[19]</sup><sup>[20]</sup><sup>[21]</sup>

In 2024, WPC upgraded Ki to support 2.2 kW wireless power delivery.<sup>[22]</sup><sup>[23]</sup>

WPC introduced Proprietary Power Delivery Extension to allow phone OEMs to deliver higher than Baseline Power Profile's 5 W or the Extended Power Profile's 15 W. Currently, only Samsung has published their compliance test.<sup>[24]</sup> Other phone companies that use proprietary standards for fast wireless charging include Apple, Huawei and Google.<sup>[citation needed ]</sup>

With Qi version 2.0, WPC introduced Magnetic Power Profile (MPP), an optional part of the specification based on Apple's MagSafe for iPhone. This enables magnetic attachment and alignment with a ring of permanent magnets around the charging coil and is backwards compatible with MagSafe devices. Devices that implement MPP use a new logo and branding, Qi2 in a circle, to distinguish them from Qi devices that do not support MPP (even if they otherwise support Qi v2.0 or later).<sup>[25]</sup> The "Qi2 in a circle" logo has previously been sporadically used for Qi2 without MPP, this usage is officially disapproved for new products. Previously Qi(1) products are to be labeled as Qi2, as use of the Qi(1) logo has been discontinued.<sup>[26]</sup>

## Adoption

Nokia first adopted Qi in its Lumia 920, and Samsung Mobile on the Galaxy S3 (supported via a retrofittable official Samsung back cover accessory) in 2012,<sup>[27]</sup> the Google/LG Nexus 4 followed later that year. Toyota began offering a Qi charging cradle as a factory option on its 2013 Avalon Limited,<sup>[28]</sup> with Ssangyong the second car manufacturer to offer a Qi option, also in 2013.<sup>[29]</sup>

As the Qi standard gained popularity, Qi Hotspots began to arise in places such as coffee shops, airports, sports arenas, etc.<sup>[30]</sup> In 2012, The Coffee Bean and Tea Leaf, a US coffee chain, announced plans to install inductive charging stations at selected major metropolitan cities,<sup>[31]</sup> as did Virgin Atlantic, for United Kingdom's London Heathrow Airport,<sup>[32]</sup> and New York City's John F. Kennedy International Airport.<sup>[33]</sup>

In 2015, a survey found that 76% of people surveyed in the United States and China were aware of wireless charging (an increase from 36% the previous year), and 16% of those were using it daily.<sup>[34]</sup> Furniture retailer IKEA introduced lamps and tables with integrated wireless chargers for sale in 2015,<sup>[35]</sup> and the Lexus NX gained an optional Qi charging pad in the center console.<sup>[36]</sup> An estimated 120 million wirelessly charging phones were sold that year,<sup>[34]</sup> notably the Samsung Galaxy S6, which supported both Qi and the competing Power Matters Alliance standards.<sup>[37]</sup>

By early 2017, Qi had displaced other competing standards such as Rezence.<sup>[38]</sup> On September 12, 2017, Apple announced that their new smartphones, the iPhone 8, iPhone 8 Plus, and the iPhone X, would support the Qi standard. Since then, every new iPhone version has supported the Qi wireless charging standard.<sup>[39]</sup> Apple also announced plans to expand the standard with a new protocol called AirPower, which would have added the ability to charge multiple devices at once; however, this was canceled on March 29, 2019.<sup>[40]</sup>

By the initial launch of iOS 17 in 2023, Apple launched the iPhone 15 models and iPhone 15 Pro models to support the fast 15 W Qi2-certified wireless charging.<sup>[41]</sup><sup>[42]</sup> With iOS 17.2, Apple added the fast 15 W Qi2-certified wireless charging support for the iPhone 13 models, iPhone 13 Pro models, iPhone 14 models and iPhone 14 Pro models.<sup>[43]</sup>

In July 2024, HMD Global announced the Skyline, which became the first Android device to support the Qi2 MPP standard.<sup>[44]</sup><sup>[45]</sup>

On September 9, 2024, alongside the announcement of the iPhone 16 models and iPhone 16 Pro models, Apple launched a new 25 W MagSafe charger featuring a woven braided cable design, available in 1 m and 2 m length options and maintaining the compatibility with the 15 W Qi2-certified wireless charging standard.<sup>[46]</sup><sup>[47]</sup>

In January 2025, the Wireless Power Consortium introduced the "Qi2 Ready" certification tier—announced alongside Samsung's Galaxy S25 series—for smartphones that integrate an internal charging coil while omitting built-in magnets, allowing users to achieve full Qi2 magnetic alignment when paired with any first-party or third-party magnetic case.<sup>[48]</sup>

In August 2025, the Google Pixel 10 range became the first major Android phones to include built-in magnets for Qi2 MPP.<sup>[49]</sup> The Google Pixel 10 Pro XL also became the first device to support the new Qi2 25 W standard.<sup>[50]</sup>

## Version history

Qi versions<sup>[51]</sup>

| Version number | Released<sup>[51]</sup> | Maximum power | Notes |
| --- | --- | --- | --- |
| 1.0 | July 2010 | 5 W | Power transmitter can be a single coil, coil array, or moving coil |
| 1.1 | March 2012 | 5 W | 12 different transmitter specifications, foreign object detection to prevent heating of metal objects near transmitter, added powering transmitter over USB |
| 1.2 | October 2015 | Baseline Power Profile: 5 W Extended Power Profile: 15 W | Increased maximum transmitter power to 15 W, improved thermal tests for transmitters, improved timing specs, improved foreign object detection sensitivity, optional receiver ID (WP-ID). Labeled by Samsung as "Fast Wireless Charging" (initially 10 W, introduced on the Galaxy Note 5 and S6 edge plus, August 2015) requires charging plate to be connected to Qualcomm Quick Charge 2.0-enabled 15 W USB charger (9 V, 1.67 A support). |
| 1.2.3 | February 2017 | Extended Power Profile Class 0: 5–30 W | Added Power Class 0, which allows the consumer to negotiate up to 30 W from the charger<sup>[52]</sup> |
| 1.3 | January 2021 | | Completely restructured Specification documents with 15 thematic books describing different aspects of the system Support for authentication of Qi Certified wireless chargers Improved foreign object detection features and testing (including a new low-Q test power receiver) Restrictions on the negotiable power levels Resolution of mistakes, inconsistencies, and ambiguities A substantial number of new compliance tests covering the new features as well as features that were not tested in older version of the specification |
| 2.0 | April 2023 | 15 W<sup>[53]</sup> | Incorporates Apple's MagSafe standard for alignment and mounting. Rather than requiring the user to manually align the coils through trial and error while looking for an indication of charging, it aligns the device and charging coil automatically, and also provides for mounting small devices, e.g. phones, securely enough for stationary use, or both. Initial standard supports up to 15 W power, but higher power profiles are planned. Also referred to as Qi2, and certified products may display a Qi2 logo. |
| 2.1 | September 2024 | | Support for Automatic Alignment Profile (AAP) Power Transmitters Support for Magnetic Accessory Covers – MCPE and MCPM Profiles Updated Power Profile and Feature definitions Updated tests to resolve smartphone camera bump mechanical interference with wireless charger Error corrections |
| 2.2 | April 2025 | 25 W | Support for up to 25 watt power transfer Power modes optimizing the power transfer to the capabilities of (USB-C) power adapters Gain measurement and gain linearization to optimize the power control Re-introducing capacitive modulation for power receiver communications Improved magnetic power loss accounting Mated Q-factor check to verify absence of foreign object before starting the power transfer Power loss calibration for foreign object detection above 15-watt power levels |
| 2.2.1 | July 2025 | | Introduced Qi2 25 W branding for 25-watt devices and chargers |
| 2.3 | December 2025 | | System gain change reporting for a power transmitter. |

### Qi Medium Power standard

- 2019 – 30 W to 65 W
- Future – 200 W

### Ki versions

- 2015 – 1000 W
- 2024 – 2200 W

## References

1. 1 2"An introduction to the Wireless Power Consortium standard and TI's compliant solutions" (PDF). Ti. Archived from the original (PDF) on 2015-05-29.
2. ↑"Qi Wireless Charging". Retrieved 2025-01-08.
3. ↑"Qi enabled Phones / Qi compatible Devices". Qi Wireless Charging. Retrieved September 27, 2017.
4. ↑"Member Directory". Wireless Power Consortium. Retrieved 5 December 2023.
5. ↑ Anker (2025-07-21). "Qi 2.2 Wireless Charging: What You Should Know". Anker. ISSN 1059-1028. Retrieved 2025-07-22.
6. ↑"History of the Qi Specifications". Wireless Power Consortium. Retrieved 2025-04-03.
7. ↑"Archived copy" (PDF). Archived from the original (PDF) on 2025-07-23.`{{cite web}}`: CS1 maint: archived copy as title (link)
8. ↑"About Qi". Qi. Wireless Power Consortium. Retrieved 2025-01-08.
9. ↑"Qi wireless charging". PCMag Encyclopedia. Retrieved 2026-04-22.
10. ↑"Variable Position Wireless Power Transmitter through Multiple Cooperative Flux Generators". Archived from the original on 2018-12-15.
11. ↑"The Wireless Power Consortium Releases the 0.95 Specification". Electronic Component News. 2009-09-11. Archived from the original on 2017-09-28. Retrieved 2017-09-27.
12. 1 2"Download Wireless Power Specification Part 1". Wireless Power Consortium. Archived from the original on April 3, 2016. Retrieved February 2, 2018.
13. ↑"eCoupled Wireless Power Through Granite". YouTube. Google.
14. ↑ Battezzato, Paolo (September 12, 2019). "Wireless Charging in Consumer Applications" (PDF). ST.
15. ↑ Hill, Simon (3 October 2024). "How to Add MagSafe and Qi2 to Android Phones". Tech Advisor. Retrieved 15 December 2026.
16. ↑"Medium power extension". Archived from the original on 11 March 2012.
17. ↑"Medium Power Standard". Wireless Power Consortium. Archived from the original on 2019-09-02. Retrieved 2019-09-02.
18. ↑"LG and IDT Partner on World's First Qi Extended Power Profile Smartphone". LG Newsroom. 2017-11-07. Retrieved 2019-09-03.
19. ↑"Sony Mobile Selects IDT Wireless Charging Chipset for XZ2 Smartphones and Wireless Charging Dock Solution". www.prnewswire.com (Press release). Retrieved 2019-09-03.
20. ↑ Floyd (14 May 2019). "Interviewing WPC Chairman Menno Treffers: the Future is Wireless – Chargerlab". Retrieved 2019-09-03.
21. ↑"Aquos R3のユーザビリティ｜Aquos：シャープ". シャープ スマートフォン・携帯電話 Aquos 公式サイト (in Japanese). Retrieved 2019-09-03.
22. ↑"WPC Announces Launch of Ki Certification Testing" (PDF).
23. ↑"Ki Cordless Kitchen". Wireless Power Consortium. Retrieved 2025-06-12.
24. ↑"Safety of Proprietary Extensions". Wireless Power Consortium. Archived from the original on 2019-09-03. Retrieved 2019-09-03.
25. ↑ Hollister, Sean (2023-01-04). "Qi2: How Apple might finally harness MagSafe by giving it away". The Verge. Retrieved 2023-02-16.
26. ↑ Brecher, Hannes (2024-08-20). "Qi2 without magnets: MagSafe alternative causes confusion with misleading marketing". Notebookcheck. Retrieved 2025-09-10.
27. ↑ Wired, Qi Wireless Charging: What Is It And How Does It Work In Nokia's Lumia 920?, 5 September 2012
28. ↑ The Verge, Toyota's 2013 Avalon Limited becomes world's first car to adopt Qi wireless charging, 19 December 2012
29. ↑ Torque News, Qi wireless charging system adopted by second automaker for use in cars, 25 February 2013
30. ↑ Consortium, The Wireless Power. "Global Qi Standard Powers Up Wireless Charging". www.prnewswire.com. Retrieved 2025-12-19.
31. ↑"Nokia and The Coffee Bean & Tea Leaf form partnership to introduce wireless charging to cafés across the United States". Nokia. September 5, 2012. Archived from the original on September 20, 2012. Retrieved September 21, 2012.
32. ↑"Nokia and Virgin Atlantic partner to introduce wireless charging to Virgin Atlantic Clubhouse Lounges". Nokia. September 5, 2012. Archived from the original on September 20, 2012. Retrieved September 21, 2012.
33. ↑"Nokia flies Virgin Atlantic on wireless charging". Nokia. September 11, 2012. Archived from the original on September 15, 2012. Retrieved September 21, 2012.
34. 1 2 IHS Markit, Consumer Awareness of Wireless Charging Doubles to 76 Percent in 2015, IHS Says Archived 2019-04-02 at the Wayback Machine, 24 June 2015
35. ↑ Brian, Matt (March 2015). "IKEA will start selling wireless charging lamps and tables". Engadget. Retrieved 1 March 2015.
36. ↑"Wireless Charger – Unbound Convenience". www.lexus.com. Archived from the original on 2015-02-09. Retrieved 2017-08-07.
37. ↑ Barrett, Brian (November 12, 2015). "Everything Standing Between Your Phone and Wireless Charging". Wired.
38. ↑ E&T, Qi wireless charging standard emerges victorious; adoption rapidly increasing, 17 February 2017
39. ↑"Everything You Need To Know About Qi Wireless Charging". Tenpire. June 8, 2019. Archived from the original on August 20, 2019. Retrieved August 20, 2019.
40. ↑"Apple cancels AirPower product, citing inability to meet its high standards for hardware". 29 March 2019.
41. ↑"Apple debuts iPhone 15 and iPhone 15 Plus". Apple Newsroom. Retrieved 2024-10-13.
42. ↑"Apple unveils iPhone 15 Pro and iPhone 15 Pro Max". Apple Newsroom. Retrieved 2024-10-13.
43. ↑ Peters, Jay (2023-12-05). "iPhone 13 and iPhone 14 will get Qi2 support with iOS 17.2". The Verge. Retrieved 2024-10-13.
44. ↑"HMD Skyline: More than a pretty face". HMD – Human Mobile Devices. 2024-07-18. Retrieved 2025-10-06.
45. ↑ Chokkattu, Julian (2024-08-14). "HMD's Skyline Is User-Repairable, but Its Qi2 Support Raises Some Concerns". WIRED. Retrieved 2025-09-11.
46. ↑"Apple introduces iPhone 16 and iPhone 16 Plus". Apple Newsroom. Retrieved 2024-10-13.
47. ↑"Apple debuts iPhone 16 Pro and iPhone 16 Pro Max". Apple Newsroom. Retrieved 2024-10-13.
48. ↑"Qi2's Wireless Charging Benefits Spurring Continued Expansion". Wireless Power Consortium. 6 January 2025. Retrieved 15 December 2026.
49. ↑"Take a look at the new Qi2 Pixelsnap accessories". Google. 2025-08-20. Retrieved 2025-10-06.
50. ↑" [QI-23234] Google – Pixel 10 Pro XL". Wireless Power Consortium. Retrieved 2025-10-06.
51. 1 2"History of the Qi specification". Wireless Power Consortium. Archived from the original on 2025-07-27. Retrieved 2025-07-27.
52. ↑"Qi specifications". Wireless Power Consortium. Archived from the original on 2020-04-20. Retrieved 2020-04-20.
53. ↑"What is Qi2 magnetic charging? And why you'll want it". Belkin. 12 September 2023. Retrieved 13 September 2023.