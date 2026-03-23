import serial
import requests

arduino = serial.Serial("COM3", baudrate=9600, timeout=1)

url = "http://127.0.0.1:5000/receive-data"

try:
    while True:
        if arduino.in_waiting > 0:
            data = arduino.readline().decode("utf-8").strip()
            print(f"Received: {data}")
            response = requests.post(url, json={"data": data})
            print(f"Server response: {response}")
            
except KeyboardInterrupt:
    print("Stopped by user")
finally:
    arduino.close()
    print("Serial connection closed")