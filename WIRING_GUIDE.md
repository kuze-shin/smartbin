# HC-SR04 Sensor Wiring Guide

## Arduino Uno Pinout Reference

```
        ARDUINO UNO
    ________________________
   |  RESET | USB  | POWER |
   |________|______|_______|

   |                         |
   |  DIGITAL PINS (PWM~)    |
   |  ~13 ~12 ~11 ~10  ~9    |  ← PIN 9 (TRIG)
   |  ~8   7   6   5   4     |  ← PIN 10 usually nearby
   |  3   ~2   1   0   GND   |
   |  GND                    |
   |                         |
   |  ANALOG REFERENCE       |
   |  AREF  GND  13          |
   |                         |
   |  POWER PINS             |
   |  3.3V GND 5V            |  ← 5V and GND for sensor
   |________________________|
```

## HC-SR04 Pinout

```
      ___________
     |___________|  (The curved part - sensor lens)
     |  1  2  3  4 |
     |  
     Pin 1: VCC   (5V - Red wire)
     Pin 2: TRIG  (Trigger - Yellow wire)
     Pin 3: ECHO  (Echo - Blue wire)
     Pin 4: GND   (Ground - Black wire)
```

## Complete Wiring Diagram

```
HC-SR04 Sensor Module          Arduino Uno Board
                                
VCC (Pin 1) ─────────────────→ 5V Pin
TRIG (Pin 2) ────────────────→ Digital Pin 9
ECHO (Pin 3) ────────────────→ Digital Pin 10
GND (Pin 4) ─────────────────→ GND Pin

                Power Supply
                    (either USB or separate)
                        │
                        ├────────→ 5V
                        │
                        └────────→ GND
```

## Breadboard Layout (Visual)

```
                    ARDUINO UNO
     ┌─────────────────────────────┐
     │                             │
     │  ... (Other pins)           │
     │                             │
  ~9 │ ●┐                          │──→ Digital Pin 9
 ~10 │ ●│                          │──→ Digital Pin 10
   R │ ●│  BREADBOARD              │
   E │ ●│  ┌────────────────────┐  │
   S │ ●│  │    Yellow ──────────●  │─ TRIG
   E │ ●│  │    Blue ────────────●  │─ ECHO
   T │ ●│  │    Red ─────────────●  │─ VCC (5V)
   5V│ ●├──●────────────────────●──│
  GND│ ●├──●─ Black (GND) ──────●──│─ HC-SR04
     │ ●│  │                    │  │
     │  │  │ ┌──────────────┐   │  │
     │  │  │ │  HC-SR04     │   │  │
     │  │  │ │   Sensor     │   │  │
     │  │  │ │              │   │  │
     │  │  │ └──────────────┘   │  │
     │  │  └────────────────────┘  │
     │  │                          │
     └─────────────────────────────┘
```

## Step-by-Step Wiring Instructions

### What You Need
- Arduino Uno
- HC-SR04 Sensor
- 4 Jumper Wires (preferably different colors)
- Breadboard (optional but recommended)
- USB Cable (for Arduino power)

### Connection Steps

1. **Connect VCC (Power)**
   - HC-SR04 VCC pin (usually red wire)
   - → Arduino 5V pin
   - This powers the sensor

2. **Connect GND (Ground)**
   - HC-SR04 GND pin (usually black wire)
   - → Arduino GND pin
   - This completes the power circuit

3. **Connect TRIG (Trigger Signal)**
   - HC-SR04 TRIG pin (usually yellow wire)
   - → Arduino Digital Pin 9
   - This signals the sensor to measure

4. **Connect ECHO (Echo Signal)**
   - HC-SR04 ECHO pin (usually blue wire)
   - → Arduino Digital Pin 10
   - This receives the measurement

### Verification Checklist
- [ ] All 4 wires are connected
- [ ] Red wire (VCC) goes to 5V
- [ ] Black wire (GND) goes to GND
- [ ] Yellow wire (TRIG) goes to Pin 9
- [ ] Blue wire (ECHO) goes to Pin 10
- [ ] No wires are loose
- [ ] Sensor is pointing downward into the bin

## Troubleshooting Connection Issues

### Problem: No data from sensor
**Solution:** Check physical connections
- Remove all 4 wires
- Reinsert firmly into their pins
- Look for bent or damaged pins
- Try a different breadboard if available

### Problem: Sensor gets hot
**Solution:** Power issue
- Check VCC is connected to 5V (not 3.3V)
- Check GND is properly grounded
- Ensure only ONE VCC connection (not branched)

### Problem: Inconsistent readings
**Solution:** Connection quality
- Check all wires are fully inserted
- Move wires away from moving objects
- Shield sensor from direct sunlight
- Ensure nothing is vibrating nearby

## Pin Assignments (Can be changed in code)

Currently configured:
- TRIG = Pin 9
- ECHO = Pin 10

To use different pins, edit `TrashBinSensor.ino`:
```cpp
const int TRIG_PIN = 9;   // Change this
const int ECHO_PIN = 10;  // Change this
```

Available Arduino Uno digital pins for sensors: 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13

## Distance Measurement Range

HC-SR04 Specifications:
- Minimum distance: ~2 cm
- Maximum distance: ~400 cm
- Accuracy: ±3 cm
- Frequency: 40 kHz
- Operating voltage: 5V DC
- Operating current: ~15 mA

Configure bin capacity based on your bin:
```cpp
const int BIN_CAPACITY = 30; // centimeters (edit this for your bin height)
```

Example: If your trash bin is 30cm tall (from bottom to top where sensor is):
- 0cm distance = 100% full (trash at top)
- 30cm distance = 0% full (empty)
- The Arduino code calculates the percentage automatically

## Safety Notes

✓ Safe to handle (5V operation - no high voltage)
✓ Low power consumption (~15 mA)
✓ No heat generation (unless there's a short circuit)
✓ USB power is sufficient for Arduino + Sensor

⚠ Warnings:
- Do NOT swap VCC and GND (will damage sensor)
- Do NOT apply voltage higher than 5V
- Do NOT expose to water (mount inside bin only)
- Do NOT block the sensor lens with trash
