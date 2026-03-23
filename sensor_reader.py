import serial
import requests
import json
import time

# Configuration
SERIAL_PORT = "COM3"  # Change to "/dev/ttyUSB0" if on Linux
BAUD_RATE = 9600
API_URL = "http://127.0.0.1:5000/receive-data"

def run_reader():
    print(f"📡 Connecting to Arduino on {SERIAL_PORT}...")
    
    try:
        # Initialize Serial with a slightly longer timeout for stability
        arduino = serial.Serial(SERIAL_PORT, baudrate=BAUD_RATE, timeout=2)
        time.sleep(2) # Give Arduino a moment to reset after connection
        print("✅ Connection Established. Monitoring Bins...")

        while True:
            if arduino.in_waiting > 0:
                try:
                    # 1. Read and Clean the line
                    raw_line = arduino.readline().decode("utf-8", errors="ignore").strip()
                    
                    if not raw_line:
                        continue

                    if raw_line.startswith('{'):
                        # 2. Parse JSON
                        payload = json.loads(raw_line)
                        
                        # Add a timestamp so the dashboard knows it's fresh
                        payload['status'] = "Active" if float(payload.get('fillLevel', 0)) > 80 else "Operational"

                        # 3. Send to Flask with a short timeout
                        # This prevents the script from freezing if main.py is lagging
                        try:
                            response = requests.post(API_URL, json=payload, timeout=3)
                            
                            if response.status_code == 200:
                                print(f"🚀 Sent: Bin {payload.get('binId')} | Fill: {payload.get('fillLevel')}%")
                            else:
                                print(f"⚠️ Server Error: {response.status_code}")
                        
                        except requests.exceptions.RequestException as e:
                            print(f"❌ Network Error: Could not reach Flask. (Is main.py running?)")

                    else:
                        # Print any non-JSON messages (like Serial.print statements for debugging)
                        print(f"📟 Arduino Debug: {raw_line}")

                except json.JSONDecodeError:
                    print(f"🧩 Skipping fragmented data...")
                except Exception as e:
                    print(f"❓ Unexpected Error: {e}")

    except serial.SerialException as e:
        print(f"🚫 Serial Error: Could not open {SERIAL_PORT}. Check your cable!")
    except KeyboardInterrupt:
        print("\n👋 Stopped by user.")
    finally:
        if 'arduino' in locals() and arduino.is_open:
            arduino.close()
            print("🔌 Serial connection closed.")

if __name__ == "__main__":
    run_reader()