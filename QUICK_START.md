# Quick Reference Card

## 🚀 System Startup (Choose One)

### Option A: One-Click Start (Recommended for Windows)
```
Double-click: START_SYSTEM.bat
```

### Option B: Manual Start (Two Terminals)
```bash
# Terminal 1 - Backend
python main.py

# Terminal 2 - Sensor Reader
python sensor_reader.py
```

## 📱 Access Points
- **Website:** http://localhost:5000
- **Flask API:** http://localhost:5000/receive-data
- **Dashboard Path:** Login → "Bin Status"

## ⚡ Before First Run

1. **Wire the sensor** (see WIRING_GUIDE.md)
2. **Upload Arduino code**
   - Open `arduino/TrashBinSensor.ino` in Arduino IDE
   - Tools → Port → Select your Arduino COM port
   - Upload
3. **Configure sensor_reader.py**
   - Edit: `SERIAL_PORT = 'COM3'` (use your actual COM port)
   - Find COM port in Device Manager → Ports

## 📊 Expected Output

### Arduino Sensor Output (Serial Monitor):
```
{"binId":1,"distance":15.5,"fillLevel":48.3,"status":"Medium"}
```

### Sensor Reader Output:
```
[2026-03-20 13:45:30] Connected to Arduino on COM3
[2026-03-20 13:45:32] Data sent successfully: Bin 1, Fill Level: 48.3%, Status: Medium
```

### Website Display:
- Real-time fill percentage
- Status badge (Low/Medium/High/Critical)
- Last update timestamp
- Color-coded progress bar

## 🔧 Troubleshooting Checklist

| Issue | Solution |
|-------|----------|
| Arduino not found | Check COM port in `sensor_reader.py` |
| No data from sensor | Verify HC-SR04 wiring (4 wires connected) |
| Website not updating | Ensure Flask (`main.py`) is running |
| Sensor readings wrong | Adjust `BIN_CAPACITY` in Arduino code |
| Can't upload to Arduino | Install CH340 driver or try different USB cable |

## 📝 File Locations

| File | Location | Purpose |
|------|----------|---------|
| Arduino Code | `arduino/TrashBinSensor.ino` | Upload to Arduino Uno |
| Sensor Reader | `sensor_reader.py` | Reads Arduino serial data |
| Flask Backend | `main.py` | Web server & API |
| Website Build | `web/dist/` | Static website files |
| Setup Guide | `ARDUINO_SETUP.md` | Detailed instructions |
| Wiring Guide | `WIRING_GUIDE.md` | Hardware connections |

## 🎯 Key Configuration Values

**In `arduino/TrashBinSensor.ino`:**
```cpp
const int TRIG_PIN = 9;              // Don't change
const int ECHO_PIN = 10;             // Don't change
const int BIN_CAPACITY = 30;         // ⚠️ CHANGE THIS! (your bin height in cm)
const int MEASUREMENT_INTERVAL = 1000;  // Measure every 1 second
float distanceThreshold = 1.0;       // Only report if distance changes > 1cm
```

**In `sensor_reader.py`:**
```python
SERIAL_PORT = 'COM3'      # ⚠️ CHANGE THIS! (your Arduino COM port)
BAUD_RATE = 9600         # Don't change
FLASK_URL = 'http://localhost:5000/receive-data'
```

## ✅ Success Indicators

- [ ] Arduino IDE shows "Sketch uploaded successfully"
- [ ] Serial Monitor shows sensor JSON data
- [ ] `sensor_reader.py` shows "Connected to Arduino"
- [ ] `main.py` shows "Running on http://127.0.0.1:5000"
- [ ] Website loads at http://localhost:5000
- [ ] Bin Status page shows Bin #1 with real-time data
- [ ] Fill level updates when trash is added

## 🔄 System Data Flow

```
Arduino Sensor (distance reading)
   ↓ (USB Serial 9600 baud)
sensor_reader.py (reads & converts)
   ↓ (HTTP POST)
Flask app.py (receives & broadcasts)
   ↓ (Socket.io event)
React web app (displays in real-time)
   ↓ (shown in browser)
Your Dashboard!
```

## 🛠️ Common Adjustments

### Sensor reads too often?
Increase `MEASUREMENT_INTERVAL` in Arduino code (e.g., 5000 = 5 seconds)

### Sensor doesn't detect small changes?
Increase `distanceThreshold` in Arduino code (e.g., 2.0 = 2cm minimum change)

### Percentage calculations wrong?
Adjust `BIN_CAPACITY` to your actual bin height in centimeters

### Fill level inverted?
The Arduino code assumes sensor is at top of bin pointing down:
- 0cm away = trash at top (100% full)
- BIN_CAPACITY = empty

## 📞 Need Help?

See these detailed guides:
- **ARDUINO_SETUP.md** - Complete setup with troubleshooting
- **WIRING_GUIDE.md** - Hardware connections step-by-step
- **SETUP_COMPLETE.md** - System overview

---

**You're all set! Follow the startup instructions above and open http://localhost:5000**
