# Arduino Trash Bin Sensor - Complete Setup Guide

## Overview
This system connects an Arduino Uno with an HC-SR04 ultrasonic distance sensor to monitor Trash Bin #1 in real-time through your web dashboard.

## Hardware Setup

### Components Needed
- Arduino Uno microcontroller
- HC-SR04 Ultrasonic Distance Sensor
- USB Cable (for Arduino programming and power)
- Breadboard and jumper wires
- 5V power source (optional, if not using USB power)

### Wiring Diagram
```
HC-SR04 Sensor Connections:
├── VCC (Red wire) ────→ Arduino 5V
├── GND (Black wire) ──→ Arduino GND
├── TRIG (Yellow wire) → Arduino Pin 9
└── ECHO (Blue wire) ──→ Arduino Pin 10
```

### Physical Placement
1. Mount the sensor inside your trash bin pointing downward
2. Ensure the sensor faces the trash pile with nothing obstructing the view
3. The sensor measures from ~2cm to 400cm distance
4. Adjust `BIN_CAPACITY` in Arduino code based on your bin's height

## Step 1: Upload Arduino Code

1. Download and install [Arduino IDE](https://www.arduino.cc/en/software)
2. Connect Arduino Uno to your computer via USB
3. Open Arduino IDE and go to Tools → Port → Select your Arduino's COM port
4. Go to Sketch → Upload
5. Open the file: `arduino/TrashBinSensor.ino`
6. Click Upload (arrow icon) or press Ctrl+U
7. Open Tools → Serial Monitor (Ctrl+Shift+M)
8. Verify sensor is working - you should see JSON output like:
   ```json
   {"binId":1,"distance":15.5,"fillLevel":48.3,"status":"Medium"}
   ```

## Step 2: Find Your Arduino COM Port

**Windows:**
1. Connect Arduino via USB
2. Open Device Manager (Windows Key + R, type `devmgmt.msc`)
3. Expand "Ports (COM & LPT)"
4. Look for "Arduino Uno (COM#)" or "USB Serial Device (COM#)"
5. Note the COM number (e.g., COM3, COM4)

## Step 3: Configure and Start the Sensor Reader

1. Open `sensor_reader.py` in VS Code or text editor
2. Find this line at the top:
   ```python
   SERIAL_PORT = 'COM3'  # Change to your Arduino's COM port
   ```
3. Replace `COM3` with your actual port from Step 2
4. Save the file
5. Start Flask backend in one terminal:
   ```bash
   python main.py
   ```
6. Start sensor reader in another terminal:
   ```bash
   python sensor_reader.py
   ```
7. You should see output like:
   ```
   [2026-03-20 13:45:30] Connected to Arduino on COM3
   [2026-03-20 13:45:32] Data sent successfully: Bin 1, Fill Level: 48.3%, Status: Medium
   ```

## Step 4: Access the Dashboard

1. Open your browser to `http://localhost:5000`
2. Login to the dashboard
3. Go to **Bin Status** page
4. You should see **Bin #1** with real-time sensor updates
5. As trash is added to the bin, the fill level will update automatically
6. The timestamp shows when the last update was received

## Complete System Architecture

```
Arduino Uno (with HC-SR04 Sensor)
    ↓ (USB Serial @ 9600 baud)
sensor_reader.py (Python Script)
    ↓ (HTTP POST to /receive-data)
Flask Backend (main.py)
    ↓ (Socket.io broadcast)
React Web App (Bin Status Page)
```

## Troubleshooting

### Arduino doesn't upload
- Check Tools → Board is set to "Arduino Uno"
- Check Tools → Port is correct
- Try different USB cable
- Install Arduino drivers if needed

### No data appearing in Serial Monitor
- Verify HC-SR04 wiring is correct
- Check sensor connections are not loose
- Ensure Pin 9 (TRIG) and Pin 10 (ECHO) are correct
- Try adjusting `BIN_CAPACITY` value in code

### sensor_reader.py says "Could not find Arduino"
- Verify Arduino is connected via USB
- Check COM port is correct in `sensor_reader.py`
- Try different COM port if unsure
- Run `python -m serial.tools.list_ports` to list all ports

### Data not appearing on website
- Verify Flask is running (`http://localhost:5000` should load)
- Check sensor_reader.py output for errors
- Verify sensor data is being received (check Flask console output)
- Try refreshing the browser page

### Sensor readings seem incorrect
- Adjust `BIN_CAPACITY` to match your actual bin height
- Make sure nothing is blocking the sensor
- Clean sensor lens if dirty
- Ensure sensor is vertical (not tilted)

## Configuration Options (in TrashBinSensor.ino)

```cpp
const int TRIG_PIN = 9;              // HC-SR04 trigger pin
const int ECHO_PIN = 10;             // HC-SR04 echo pin
const int BIN_CAPACITY = 30;         // Bin height in cm (IMPORTANT - adjust this!)
const int MEASUREMENT_INTERVAL = 1000;  // Measure every 1 second
const int MAX_DISTANCE = 400;        // Maximum sensor range
float distanceThreshold = 1.0;       // Only report if distance changes > 1cm
```

## Adjusting Sensor Sensitivity

- **Slower updates:** Increase `MEASUREMENT_INTERVAL` (e.g., 5000 for 5 seconds)
- **More responsive:** Decrease `MEASUREMENT_INTERVAL` (e.g., 500 for half-second)
- **Ignore small changes:** Increase `distanceThreshold` (e.g., 2.0 for 2cm)
- **Include all changes:** Decrease `distanceThreshold` (e.g., 0.5 for 0.5cm)

## Running Everything (Startup Sequence)

**Terminal 1 - Flask Backend:**
```bash
cd "c:\Users\Menzen\Desktop\New folder"
python main.py
```
Wait for: `Running on http://127.0.0.1:5000`

**Terminal 2 - Sensor Reader:**
```bash
cd "c:\Users\Menzen\Desktop\New folder"
python sensor_reader.py
```
Wait for: `Connected to Arduino on COMX`

**Browser:**
Open `http://localhost:5000` and navigate to Bin Status

## Sensor Status Meanings

- **Low:** 0-30% fill level - Plenty of space
- **Medium:** 30-60% fill level - Monitor for collection
- **High:** 60-80% fill level - Collection recommended soon
- **Critical:** 80-100% fill level - Immediate collection needed

## Notes

- Only Bin #1 is connected to the Arduino sensor
- Other bins will use mock data (editable from dashboard)
- Sensor data updates every ~1 second or when change > 1cm detected
- Website shows "● [timestamp]" indicator for live sensor data
- Data is broadcast to all connected clients in real-time
