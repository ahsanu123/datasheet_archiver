*onsemi™*

*Share Feedback
Your Opinion Matters*

*DATA SHEET*

*www.onsemi.com*

# 500 mA, Very Low Dropout Bias Rail CMOS Voltage Regulator

XDFN6
CASE 711AT

# NCP133

The NCP133 is a 500 mA VLDO equipped with NMOS pass transistor and a separate bias supply voltage ($V_{BIAS}$). The device provides very stable, accurate output voltage with low noise suitable for space constrained, noise sensitive applications. In order to optimize performance for battery operated portable applications, the NCP133 features low $I_{Q}$ consumption. The XDFN6 1.2 mm x 1.2 mm package is optimized for use in space constrained applications.

# Features

• Input Voltage Range: 0.8 V to 5.5 V

• Bias Voltage Range: 2.4 V to 5.5 V

• Adjustable and Fixed Voltage Versions Available

• Output Voltage Range: 0.8 V to 2.1 V (Fixed) and 0.8 V to 3.6 V (Adjustable)

• ±1.5% Accuracy over Temperature, 0.5% VOUT @ 25°C

• Ultra-Low Dropout: Typ. 140 mV at 500 mA

• Very Low Bias Input Current of Typ. 80 µA

• Very Low Bias Input Current in Disable Mode: Typ. 0.5 μA

● Logic Level Enable Input for ON/OFF Control

• Output Active Discharge Option Available

• Stable with a 2.2 µF Ceramic Capacitor

• Available in XDFN6 - 1.2 mm x 1.2 mm x 0.4 mm Package

• These Devices are Pb–Free, Halogen Free/BFR Free and are RoHS Compliant

# Typical Applications

• Battery-powered Equipment

• Smartphones, Tablets

• Cameras, DVRs, STB and Camcorders

# MARKING DIAGRAM

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/654a134f8174760fca0fe86d783cbef1a77c1302bcf3bce78010454dd13cf458.png)

XX = Specific Device Code

M = Date Code

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/80d2934c74a2f9a57b3ea2531a37a612354a6439ce2c95fb137567654e42bc73.png)

# ORDERING INFORMATION

See detailed ordering and shipping information on page 9 of this data sheet.

NOTE: Some of the devices on this data sheet have been DISCONTINUED. Please refer to the table on page 9.

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/c0241e9420da77ad6d60e7340833bbfb124045eb0784b4353b640f4c8f21b193.png)

*Figure 1. Typical Application Schematics*

*© Semiconductor Components Industries, LLC, 2015*

*June, 2024 - Rev. 8*

*1*

*Publication Order Number:*

*NCP133/D*


# NCP133

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/bac554af11d74b8074c5c72b9efef6317c22d4c463d042aab96834e845431ad3.png)

*Active output discharge function is present only in NCP133AMXyyyTCG devices. yyy denotes the particular output voltage option.

*Figure 2. Simplified Schematic Block Diagram – Fixed Version*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/63f7b51b432c7d27a5f9760cebace00f267df074ef320126e75c65f921260fc7.png)

*Figure 3. Simplified Schematic Block Diagram – Adjustable Version*

*www.onsemi.com*

*2*

*Share Feedback
Your Opinion Matters*


*NCP133*

# PIN FUNCTION DESCRIPTION

<table><tr><td>Pin No. XDFN6</td><td>Pin Name</td><td>Description</td></tr><tr><td>1</td><td>OUT</td><td>Regulated Output Voltage pin</td></tr><tr><td>2 (Fixed)</td><td>N/C</td><td>Not internally connected (Note 1)</td></tr><tr><td>2 (Adj)</td><td>ADJ</td><td>Adjustable Regulator Feedback Input. Connect to output voltage resistor divider central node.</td></tr><tr><td>3</td><td>EN</td><td>Enable pin. Driving this pin high enables the regulator. Driving this pin low puts the regulator into shutdown mode.</td></tr><tr><td>4</td><td>BIAS</td><td>Bias voltage supply for internal control circuits. This pin is monitored by internal Under-Voltage Lockout Circuit.</td></tr><tr><td>5</td><td>GND</td><td>Ground</td></tr><tr><td>6</td><td>IN</td><td>Input Voltage Supply pin</td></tr><tr><td>Pad</td><td></td><td>Should be soldered to the ground plane for increased thermal performance.</td></tr></table>

1. True no connect. Printed circuit board traces are allowable

# ABSOLUTE MAXIMUM RATINGS

<table><tr><td>Rating</td><td>Symbol</td><td>Value</td><td>Unit</td></tr><tr><td>Input Voltage (Note 2)</td><td>$V_{IN}$</td><td>-0.3 to 6</td><td>V</td></tr><tr><td>Output Voltage</td><td>$V_{OUT}$</td><td>-0.3 to $(V_{IN}+0.3)\leq6$</td><td>V</td></tr><tr><td>Chip Enable, Bias and Adj Input</td><td>$V_{EN},V_{BIAS},V_{ADJ}$</td><td>-0.3 to 6</td><td>V</td></tr><tr><td>Output Short Circuit Duration</td><td>$t_{SC}$</td><td>unlimited</td><td>s</td></tr><tr><td>Maximum Junction Temperature</td><td>$T_{J}$</td><td>150</td><td>°C</td></tr><tr><td>Storage Temperature</td><td>$T_{STG}$</td><td>-55 to 150</td><td>°C</td></tr><tr><td>ESD Capability, Human Body Model (Note 3)</td><td>$ESD_{HBM}$</td><td>2000</td><td>V</td></tr><tr><td>ESD Capability, Machine Model (Note 3)</td><td>$ESD_{MM}$</td><td>200</td><td>V</td></tr></table>

Stresses exceeding those listed in the Maximum Ratings table may damage the device. If any of these limits are exceeded, device functionality should not be assumed, damage may occur and reliability may be affected.

2. Refer to ELECTRICAL CHARACTERISTICS and APPLICATION INFORMATION for Safe Operating Area.

3. This device series incorporates ESD protection (except OUT pin) and is tested by the following methods:

ESD Human Body Model tested per EIA/JESD22–A114

ESD Machine Model tested per EIA/JESD22–A115

Latchup Current Maximum Rating tested per JEDEC standard: JESD78.

# THERMAL CHARACTERISTICS (Note 4)

<table><tr><td>Characteristic</td><td>Symbol</td><td>Value</td><td>Unit</td></tr><tr><td>Thermal Resistance, Junction-to-Air</td><td>R_{thJA}</td><td>110</td><td rowspan="6">°C/W</td></tr><tr><td>Thermal Resistance, Junction-to-Case (top)</td><td>R_{thJCt}</td><td>167</td></tr><tr><td>Thermal Resistance, Junction-to-Case (bottom)</td><td>R_{thJCb}</td><td>33</td></tr><tr><td>Thermal Resistance, Junction-to-Board (top)</td><td>R_{thJBt}</td><td>44</td></tr><tr><td>Thermal Characterization Parameter, Junction-to-Case (top)</td><td>P_{siJCt}</td><td>4.8</td></tr><tr><td>Thermal Characterization Parameter, Junction-to-Board [FEM]</td><td>P_{siJB}</td><td>42</td></tr></table>

4. Measured according to JEDEC board specification (board 2S2P, Cu layer thickness 1 oz, Cu area 1 in$^{2}$, no airflow). Detailed description can be found in JESD51-7, MIL-STD-883E, JESD51-8

*www.onsemi.com*

*3*

*Share Feedback Your Opinion Matters*


*NCP133*

*ELECTRICAL CHARACTERISTICS $-40^{\circ}\text{C}\leq\text{T}_{\text{J}}\leq85^{\circ}\text{C}$; $V_{\text{BIAS}}=2.7\text{ V}$ or $(V_{\text{OUT}}+1.6\text{ V})$, whichever is greater, $V_{\text{IN}}=V_{\text{OUT(NOM)}}+0.3\text{ V}$, $I_{\text{OUT}}=1\text{ mA}$, $V_{\text{EN}}=1\text{ V}$, unless otherwise noted. $C_{\text{IN}}=1\mu\text{F}$, $C_{\text{OUT}}=2.2\mu\text{F}$. Typical values are at $\text{T}_{\text{J}}=+25^{\circ}\text{C}$. Min/Max values are for $-40^{\circ}\text{C}\leq\text{T}_{\text{J}}\leq85^{\circ}\text{C}$ unless otherwise noted. (Note 6)*

<table><tr><td>Parameter</td><td>Test Conditions</td><td>Symbol</td><td>Min</td><td>Typ</td><td>Max</td><td>Unit</td></tr><tr><td>Operating Input Voltage Range</td><td></td><td>VIN</td><td>VOUT + VDO</td><td></td><td>5.5</td><td>V</td></tr><tr><td>Operating Bias Voltage Range</td><td></td><td>VBIAS</td><td>(VOUT + 1.40) ≥ 2.4</td><td></td><td>5.5</td><td>V</td></tr><tr><td>Undervoltage Lock-out</td><td>VBIAS Rising Hysteresis</td><td>UVLO</td><td></td><td>1.6 0.2</td><td></td><td>V</td></tr><tr><td>Reference Voltage (Adj devices only)</td><td>TJ = +25°C</td><td>VREF</td><td></td><td>0.800</td><td></td><td>V</td></tr><tr><td>Output Voltage Accuracy</td><td>(Note 5)</td><td>VOUT</td><td></td><td>±0.5</td><td></td><td>%</td></tr><tr><td>Output Voltage Accuracy (Note 5)</td><td>-40°C ≤ TJ ≤ 85°C, VOUT(NOM) + 0.3 V ≤ VIN ≤ VOUT(NOM) + 1.0 V, 2.7 V or (VOUT(NOM) + 1.6 V), whichever is greater &lt; VBIAS &lt; 5.5 V, 1 mA &lt; IOUT &lt; 500 mA</td><td>VOUT</td><td>-1.5</td><td></td><td>+1.5</td><td>%</td></tr><tr><td>VIN Line Regulation</td><td>VOUT(NOM) + 0.3 V ≤ VIN ≤ 5.0 V</td><td>LineReg</td><td></td><td>0.01</td><td></td><td>%/V</td></tr><tr><td>VBIAS Line Regulation</td><td>2.7 V or (VOUT(NOM) + 1.6 V), whichever is greater &lt; VBIAS &lt; 5.5 V</td><td>LineReg</td><td></td><td>0.01</td><td></td><td>%/V</td></tr><tr><td>Load Regulation</td><td>IOUT = 1 mA to 500 mA</td><td>LoadReg</td><td></td><td>1.5</td><td></td><td>mV</td></tr><tr><td rowspan="2">VIN Dropout Voltage</td><td>IOUT = 150 mA (Note 7)</td><td>VDO</td><td></td><td>37</td><td>75</td><td rowspan="2">mV</td></tr><tr><td>IOUT = 500 mA (Note 7)</td><td>VDO</td><td></td><td>140</td><td>250</td></tr><tr><td>VBIAS Dropout Voltage</td><td>IOUT = 500 mA, VIN = VBIAS (Notes 7, 8)</td><td>VDO</td><td></td><td>1.1</td><td>1.5</td><td>V</td></tr><tr><td>Output Current Limit</td><td>VOUT = 90% VOUT(NOM)</td><td>ICL</td><td>550</td><td>800</td><td>1000</td><td>mA</td></tr><tr><td>ADJ Pin Operating Current (ADJ devices only)</td><td></td><td>IADJ</td><td></td><td>0.1</td><td>0.5</td><td>μA</td></tr><tr><td>Bias Pin Operating Current</td><td>VBIAS = 2.7 V</td><td>IBIAS</td><td></td><td>80</td><td>110</td><td>μA</td></tr><tr><td>Bias Pin Disable Current</td><td>VEN ≤ 0.4 V</td><td>IBIAS(DIS)</td><td></td><td>0.5</td><td>1</td><td>μA</td></tr><tr><td>Vinput Pin Disable Current</td><td>VEN ≤ 0.4 V</td><td>IVIN(DIS)</td><td></td><td>0.5</td><td>1</td><td>μA</td></tr><tr><td rowspan="2">EN Pin Threshold Voltage</td><td>EN Input Voltage “H”</td><td>VEN(H)</td><td>0.9</td><td></td><td></td><td rowspan="2">V</td></tr><tr><td>EN Input Voltage “L”</td><td>VEN(L)</td><td></td><td></td><td>0.4</td></tr><tr><td>EN Pull Down Current</td><td>VEN = 5.5 V</td><td>IEN</td><td></td><td>0.3</td><td>1</td><td>μA</td></tr><tr><td>Turn-On Time</td><td>From assertion of VEN to VOUT = 98% VOUT(NOM): VOUT(NOM) = 1.0 V</td><td>ION</td><td></td><td>150</td><td></td><td>μs</td></tr><tr><td rowspan="2">Power Supply Rejection Ratio</td><td>VIN to VOUT, f = 1 kHz, IOUT = 150 mA, VIN ≥ VOUT +0.5 V</td><td>PSRR(VIN)</td><td></td><td>70</td><td></td><td>dB</td></tr><tr><td>VBIAS to VOUT, f = 1 kHz, IOUT = 150 mA, VIN ≥ VOUT +0.5 V</td><td>PSRR(VBIAS)</td><td></td><td>80</td><td></td><td>dB</td></tr><tr><td>Output Noise Voltage (Fixed Volt.)</td><td>VIN = VOUT +0.5 V, VOUT(NOM) = 1 V, f = 10 Hz to 100 kHz</td><td>VN</td><td></td><td>40</td><td></td><td>μVRMS</td></tr><tr><td>Output Noise Voltage (Adj devices)</td><td>VIN = VOUT +0.5 V, f = 10 Hz to 100 kHz</td><td>VN</td><td></td><td>50 x VOUT</td><td></td><td>μVRMS</td></tr><tr><td rowspan="2">Thermal Shutdown Threshold</td><td>Temperature increasing</td><td></td><td></td><td>160</td><td></td><td rowspan="2">°C</td></tr><tr><td>Temperature decreasing</td><td></td><td></td><td>140</td><td></td></tr><tr><td>Output Discharge Pull-Down</td><td>VEN ≤ 0.4 V, VOUT = 0.5 V, NCP133A options only</td><td>RDISCH</td><td></td><td>150</td><td></td><td>Ω</td></tr></table>

Product parametric performance is indicated in the Electrical Characteristics for the listed test conditions, unless otherwise noted. Product performance may not be indicated by the Electrical Characteristics if operated under different conditions.

5. Adjustable devices tested at 0.8 V; external resistor tolerance is not taken into account.

6. Performance guaranteed over the indicated operating temperature range by design and/or characterization. Production tested at $T_{A}=25^{\circ}C$. Low duty cycle pulse techniques are used during the testing to maintain the junction temperature as close to ambient as possible.

7. Dropout voltage is characterized when $V_{OUT}$ falls 3% below $V_{OUT(NOM)}$.

8. For output voltages below 0.9 V, $V_{BIAS}$ dropout voltage does not apply due to a minimum Bias operating voltage of 2.4 V.

*www.onsemi.com*

*4*

*Share Feedback
Your Opinion Matters*


*NCP133*

*TYPICAL CHARACTERISTICS*

AT $T_{J}=+25^{\circ}C$, $V_{IN}=V_{OUT(TYP)}+0.3V$, $V_{BIAS}=2.7V$, $V_{EN}=V_{BIAS}$, $V_{OUT(NOM)}=1.0V$, $I_{OUT}=500MA$, $C_{IN}=1MF$, $C_{BIAS}=0.1MF$, AND $C_{OUT}=2.2MF$ (EFFECTIVE CAPACITANCE), UNLESS OTHERWISE NOTED.

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/d9e4e8f0cf602b82d99e6cc90c5a36d2816a4fcf5354ca79348ed46f4a2f8dbf.png)

*Figure 4. $V_{IN}$ Dropout Voltage vs. $I_{OUT}$ and Temperature $T_{J}$*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/a8f29c5aaa03df758797987a97990a90f30e59a948fdf271beb8ac200f6af570.png)

*Figure 5. $V_{IN}$ Dropout Voltage vs. ($V_{BIAS}-V_{OUT}$) and Temperature $T_{J}$*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/ad55425bbcfe4ae4516aa9c7a5845b28766558b9b0f8f3af3b63efb90d197778.png)

*Figure 6. $V_{IN}$ Dropout Voltage vs. ($V_{BIAS}$ - $V_{OUT}$) and Temperature $T_{J}$*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/ca8af8700a9b8839576e61ff42bc71bb9ccf69578425c60cca940388f4a1ac85.png)

*Figure 7. $V_{IN}$ Dropout Voltage vs. ($V_{BIAS}-V_{OUT}$) and Temperature $T_{J}$*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/ead8745961e3a6f62b83b3679e011c3acbb29c80ae9ba0ecabe01b93d7af0ea0.png)

*Figure 8. $V_{BIAS}$ Dropout Voltage vs. $I_{OUT}$ and Temperature $T_{J}$*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/443666fe6d6c6a4acbc5275ae29300f030221649881b5621abf19fcb546cc137.png)

*Figure 9. BIAS Pin Current vs. $I_{OUT}$ and Temperature $T_{J}$*

*www.onsemi.com*

*5*

*Share Feedback
Your Opinion Matters*


*NCP133*

# TYPICAL CHARACTERISTICS (continued)

AT $T_{J}=+25^{\circ}C$, $V_{IN}=V_{OUT(TYP)}+0.3V$, $V_{BIAS}=2.7V$, $V_{EN}=V_{BIAS}$, $V_{OUT(NOM)}=1.0V$, $I_{OUT}=500MA$,
$C_{IN}=1MF$, $C_{BIAS}=0.1MF$, AND $C_{OUT}=2.2MF$ (EFFECTIVE CAPACITANCE), UNLESS OTHERWISE NOTED.

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/f9cb33367ac6583f9947a5e73e192eb9b81b837487d8016988dafc819572c5f0.png)

*Figure 10. BIAS Pin Current vs. $V_{BIAS}$ and Temperature $T_{J}$*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/78da50e2860629ed7d8df14ec4c77d70e4f0edbfc7b2a9058f9f46fa3b1725c5.png)

*Figure 11. Current Limit vs. ($V_{BIAS}-V_{OUT}$)*

*www.onsemi.com*

*6*

*Share Feedback
Your Opinion Matters*


*NCP133*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/743801c7ad3d3d658e1a623343da9fd2c119b3b406408f74e4cac74f95001aa9.png)

*Figure 12. Typical Application: Low–Voltage DC/DC Post–Regulator with ON/OFF Functionality*

The NCP133 dual-rail very low dropout voltage regulator is using NMOS pass transistor for output voltage regulation from $V_{IN}$ voltage. All the low current internal control circuitry is powered from the $V_{BIAS}$ voltage.

The use of an NMOS pass transistor offers several advantages in applications. Unlike PMOS topology devices, the output capacitor has reduced impact on loop stability. Vin to Vout operating voltage difference can be very low compared with standard PMOS regulators in very low Vin applications.

The NCP133 offers smooth monotonic start-up. The controlled voltage rising limits the inrush current.

The Enable (EN) input is equipped with internal hysteresis. NCP133 Voltage linear regulator Fixed and Adjustable version is available.

# Output Voltage Adjust

The required output voltage of Adjustable devices can be adjusted from 0.8 V to 3.6 V using two external resistors.
Typical application schematics is shown in Figure 13.

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/36f31489a4169c148005fbfb25093ec998d981a8a3118c9836a18f08c0383d27.png)

*Figure 13. Typical Application Schematics*

It is recommended to keep the total serial resistance of resistors (R1 + R2) no greater than 100 kΩ.

Recommended resistor values for programming the frequently used voltages can be found in the Table 1.

# Dropout Voltage

Because of two power supply inputs $V_{IN}$ and $V_{BIAS}$ and one $V_{OUT}$ regulator output, there are two Dropout voltages specified.

The first, the $V_{IN}$ Dropout voltage is the voltage difference ($V_{IN}-V_{OUT}$) when $V_{OUT}$ starts to decrease by percent specified in the Electrical Characteristics table. $V_{BIAS}$ is high enough; specific value is published in the Electrical Characteristics table.

The second, $V_{BIAS}$ dropout voltage is the voltage difference ($V_{BIAS}-V_{OUT}$) when $V_{IN}$ and $V_{BIAS}$ pins are joined together and $V_{OUT}$ starts to decrease.

# Input and Output Capacitors

The device is designed to be stable for ceramic output capacitors with Effective capacitance in the range from 2.2 µF to 10 µF. The device is also stable with multiple capacitors in parallel, having the total effective capacitance in the specified range.

In applications where no low input supplies impedance available (PCB inductance in $V_{IN}$ and/or $V_{BIAS}$ inputs as example), the recommended $C_{IN}=1\ \mu\text{F}$ and $C_{BIAS}=0.1\ \mu\text{F}$ or greater. Ceramic capacitors are recommended. For the best performance all the capacitors should be connected to the NCP133 respective pins directly in the device PCB copper layer, not through vias having not negligible impedance.

When using small ceramic capacitor, their capacitance is not constant but varies with applied DC biasing voltage, temperature and tolerance. The effective capacitance can be much lower than their nominal capacitance value, most importantly in negative temperatures and higher LDO output voltages. That is why the recommended Output capacitor capacitance value is specified as Effective value in the specific application conditions.

*www.onsemi.com*

*7*

*Share Feedback Your Opinion Matters*


*NCP133*

# Enable Operation

The enable pin will turn the regulator on or off. The threshold limits are covered in the electrical characteristics table in this data sheet. If the enable function is not to be used then the pin should be connected to $V_{IN}$ or $V_{BIAS}$.

# Current Limitation

The internal Current Limitation circuitry allows the device to supply the full nominal current and surges but protects the device against Current Overload or Short.

# Thermal Protection

Internal thermal shutdown (TSD) circuitry is provided to protect the integrated circuit in the event that the maximum junction temperature is exceeded. When TSD activated, the regulator output turns off. When cooling down under the low temperature threshold, device output is activated again. This TSD feature is provided to prevent failures from accidental overheating.

Activation of the thermal protection circuit indicates excessive power dissipation or inadequate heatsinking. For reliable operation, junction temperature should be limited to +125°C maximum.

*Table 1. RESISTOR VALUES FOR PROGRAMMING THE OUTPUT VOLTAGE*

<table><tr><td>V_{OUT} (V)</td><td>R_{1} (kΩ)</td><td>R_{2} (kΩ)</td></tr><tr><td>0.8</td><td>Short</td><td>Open</td></tr><tr><td>0.9</td><td>10.0</td><td>80.6</td></tr><tr><td>1.0</td><td>19.6</td><td>78.7</td></tr><tr><td>1.05</td><td>24.3</td><td>78.7</td></tr><tr><td>1.1</td><td>24.9</td><td>66.5</td></tr><tr><td>1.2</td><td>33.2</td><td>66.5</td></tr><tr><td>1.5</td><td>43.2</td><td>49.9</td></tr><tr><td>1.8</td><td>41.2</td><td>33.2</td></tr><tr><td>2.5</td><td>42.2</td><td>20.0</td></tr><tr><td>3.3</td><td>61.9</td><td>20.0</td></tr></table>

NOTE: VOUT = 0.8 x (1 + R1/R2)

Resistors in the table are standard 1% types

*www.onsemi.com*

*8*

*Share Feedback
Your Opinion Matters*


*NCP133*

# ORDERING INFORMATION

<table><tr><td>Device</td><td>Nominal Output Voltage</td><td>Marking</td><td>Marking Rotation</td><td>Option</td><td>Package</td><td>Shipping†</td></tr><tr><td>NCP133AMX090TCG</td><td>0.90 V</td><td>D</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb–Free)</td><td>3000 or 5000 / Tape &amp; Reel (Note 9)</td></tr><tr><td>NCP133AMX105TCG</td><td>1.05 V</td><td>4</td><td>0°</td><td>Output Active Discharge</td><td>XDFN6 (Pb–Free)</td><td>3000 or 5000 / Tape &amp; Reel (Note 9)</td></tr><tr><td>NCP133AMX115TCG</td><td>1.15 V</td><td>T</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb–Free)</td><td>3000 or 5000 / Tape &amp; Reel (Note 9)</td></tr><tr><td>NCP133AMX120TCG</td><td>1.20 V</td><td>6</td><td>0°</td><td>Output Active Discharge</td><td>XDFN6 (Pb–Free)</td><td>3000 or 5000 / Tape &amp; Reel (Note 9)</td></tr><tr><td>NCP133AMX125TCG</td><td>1.25 V</td><td>E</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb–Free)</td><td>3000 or 5000 / Tape &amp; Reel (Note 9)</td></tr><tr><td>NCP133AMXADJTCG</td><td>ADJ</td><td>K</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb–Free)</td><td>3000 or 5000 / Tape &amp; Reel (Note 9)</td></tr></table>

# DISCONTINUED (Note 10)

<table><tr><td>NCP133AMX090TAG</td><td>0.90 V</td><td>D</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb-Free)</td><td>3000 or 5000 / Tape &amp; Reel (Note 9)</td></tr><tr><td>NCP133AMX100TCG</td><td>1.00 V</td><td>3</td><td>0°</td><td>Output Active Discharge</td><td>XDFN6 (Pb-Free)</td><td>3000 / Tape &amp; Reel</td></tr><tr><td>NCP133AMX110TCG</td><td>1.10 V</td><td>5</td><td>0°</td><td>Output Active Discharge</td><td>XDFN6 (Pb-Free)</td><td>3000 / Tape &amp; Reel</td></tr><tr><td>NCP133AMX130TCG</td><td>1.30 V</td><td>F</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb-Free)</td><td>3000 / Tape &amp; Reel</td></tr><tr><td>NCP133AMX150TCG</td><td>1.50 V</td><td>J</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb-Free)</td><td>3000 / Tape &amp; Reel</td></tr><tr><td>NCP133AMX180TCG</td><td>1.80 V</td><td>Q</td><td>90°</td><td>Output Active Discharge</td><td>XDFN6 (Pb-Free)</td><td>3000 / Tape &amp; Reel</td></tr><tr><td>NCP133BMXADJTCG</td><td>ADJ</td><td>P</td><td>90°</td><td>Non-Active Discharge</td><td>XDFN6 (Pb-Free)</td><td>3000 / Tape &amp; Reel</td></tr></table>

†For information on tape and reel specifications, including part orientation and tape sizes, please refer to our Tape and Reel Packaging Specifications Brochure, BRD8011/D.

To order other package and voltage variants, please contact your onsemi sales representative

9. Product processed after October 1, 2022 are shipped with quantity 5000 units / Tape & Reel.

10. DISCONTINUED: These devices are not recommended for new design. Please contact your onsemi representative for information. The most current information on these devices may be available on www.onsemi.com.

*www.onsemi.com*

*9*

*Share Feedback Your Opinion Matters*


*onsemi™*

*MECHANICAL CASE OUTLINE*

*PACKAGE DIMENSIONS*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/abc2637fbb71cd158c0ce960691d16fa61a8cbad51342db3f075200e6a476ad7.png)

# XDFN6 1.20x1.20, 0.40P
CASE 711AT
ISSUE C

DATE 04 DEC 2015

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/6d35ea326267b6a21383b53366a5624dd1e35837f8efafbe4d6498677ca2df0f.png)

NOTES:

1. DIMENSIONING AND TOLERANCING PER ASME Y14.5M, 1994.

2. CONTROLLING DIMENSION: MILLIMETERS.

3. DIMENSION b APPLIES TO THE PLATED TERMINALS.

4. COPLANARITY APPLIES TO THE PAD AS WELL AS THE TERMINALS.

<table><tr><td rowspan="2">DIM</td><td colspan="3">MILLIMETERS</td></tr><tr><td>MIN</td><td>TYP</td><td>MAX</td></tr><tr><td>A</td><td>0.30</td><td>0.37</td><td>0.45</td></tr><tr><td>A1</td><td>0.00</td><td>0.03</td><td>0.05</td></tr><tr><td>b</td><td>0.13</td><td>0.18</td><td>0.23</td></tr><tr><td>D</td><td>1.15</td><td>1.20</td><td>1.25</td></tr><tr><td>D2</td><td>0.84</td><td>0.94</td><td>1.04</td></tr><tr><td>E</td><td>1.15</td><td>1.20</td><td>1.25</td></tr><tr><td>E2</td><td>0.20</td><td>0.30</td><td>0.40</td></tr><tr><td>e</td><td colspan="3">0.40 BSC</td></tr><tr><td>L</td><td>0.15</td><td>0.20</td><td>0.25</td></tr><tr><td>L1</td><td>0.00</td><td>0.05</td><td>0.10</td></tr></table>

# GENERIC
MARKING DIAGRAM*

XX = Specific Device Code

M = Date Code

*This information is generic. Please refer to device data sheet for actual part marking. Pb-Free indicator, “G” or microdot “■”, may or may not be present.

# RECOMMENDED MOUNTING FOOTPRINT*

![](https://free-oxr.somark.cn/api/v1/files/b6dd3256c32d44cfa0bc72e458b2b1ee/59781d89bc29fcb75b3123f5008f51a974044e349b6a5749faf4f8736988acce.png)

*For additional information on our Pb–Free strategy and soldering details, please download the onsemi Soldering and Mounting Techniques Reference Manual, SOLDERRM/D.

<table><tr><td>DOCUMENT NUMBER:</td><td>98AON76141F</td><td colspan="2">Electronic versions are uncontrolled except when accessed directly from the Document Repository. Printed versions are uncontrolled except when stamped “CONTROLLED COPY” in red.</td></tr><tr><td>DESCRIPTION:</td><td colspan="2">XDFN6, 1.20 X 1.20, 0.40P</td><td>PAGE 1 OF 1</td></tr></table>

[^25]: onsemi and onsemi are trademarks of Semiconductor Components Industries, LLC dba onsemi or its subsidiaries in the United States and/or other countries. onsemi reserves the right to make changes without further notice to any products herein. onsemi makes no warranty, representation or guarantee regarding the suitability of its products for any particular purpose, nor does onsemi assume any liability arising out of the application or use of any product or circuit, and specifically disclaims any and all liability, including without limitation special, consequential or incidental damages. onsemi does not convey any license under its patent rights nor the rights of others.

*© Semiconductor Components Industries, LLC, 2013*

*www.onsemi.com*


onsemi, onsemi, and other names, marks, and brands are registered and/or common law trademarks of Semiconductor Components Industries, LLC dba "onsemi" or its affiliates and/or subsidiaries in the United States and/or other countries. onsemi owns the rights to a number of patents, trademarks, copyrights, trade secrets, and other intellectual property. A listing of onsemi's product/patent coverage may be accessed at www.onsemi.com/site/pdf/Patent_Marking.pdf. onsemi reserves the right to make changes at any time to any products or information herein, without notice. The information herein is provided "as-is" and onsemi makes no warranty, representation or guarantee regarding the accuracy of the information, product features, availability, functionality, or suitability of its products for any particular purpose, nor does onsemi assume any liability arising out of the application or use of any product or circuit, and specifically disclaims any and all liability, including without limitation special, consequential or incidental damages. Buyer is responsible for its products and applications using onsemi products, including copies of its products with the same effect of and on the release of any product or application. The following products may vary under time. All operating parameters, including "Typicals" must be accounted for in any contract, agreement, contract or contract条件, and all such applications and actual performance may vary over time. All operating parameters, including "Typicals" must be validated for each customer application by customer's technical experts. onsemi does not convey any license under any of its intellectual property rights nor the rights of others. onsemi products are not designed, intended, or authorized for use as a critical component in life support systems or any FDA Class 3 medical devices or medical devices with a same or similar classification in a foreign jurisdiction or any devices intended for implantation in the human body. Should Buyer purchase or use onsemi products for any such unintended or unauthorized application, Buyer shall indemnify and hold onsemi and its officers, employees, subsidiaries, affiliates, and distributors harmless against all claims, costs, damages, and expenses, and reasonable attorney fees arising out of, directly or indirectly, any claim of personal injury or death associated with such unintended or unauthorized use, even if such claim alleges that onsemi was negligent regarding the design or manufacture of the part. onsemi is an Equal Opportunity/Affirmative Action Employer. This literature is subject to all applicable copyright laws and is not for resale in any manner.

# ADDITIONAL INFORMATION

TECHNICAL PUBLICATIONS:

Technical Library: www.onsemi.com/design/resources/technical-documentation

onsemi Website: www.onsemi.com

ONLINE SUPPORT: www.onsemi.com/support

For additional information, please contact your local Sales Representative at

www.onsemi.com/support/sales

*$\Diamond$*
