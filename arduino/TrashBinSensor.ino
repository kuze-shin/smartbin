const int TRIG_PIN = 9;
const int ECHO_PIN = 10;
const int BIN_CAPACITY = 30; // Max distance in cm (Distance when empty)
const int MEASUREMENT_INTERVAL = 2000; // 2 seconds (better for stability)

unsigned long lastMeasurementTime = 0;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  
  // Clean initial serial buffer
  while(!Serial); 
}

void loop() {
  unsigned long currentTime = millis();
  
  if (currentTime - lastMeasurementTime >= MEASUREMENT_INTERVAL) {
    lastMeasurementTime = currentTime;
    
    float distance = measureDistance();
    float fillLevel = calculateFillLevel(distance);
    
    // Determine status based on what your React Overview expects
    String status = (fillLevel > 80) ? "Active" : "Operational";

    // --- JSON OUTPUT ---
    // This format matches your Python json.loads() perfectly
    Serial.print("{\"binId\":\"Bin-01\","); 
    Serial.print("\"fillLevel\":");
    Serial.print(fillLevel);
    Serial.print(",\"status\":\"");
    Serial.print(status);
    Serial.println("\"}");
  }
}

float measureDistance() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  
  long duration = pulseIn(ECHO_PIN, HIGH, 30000);
  if (duration == 0) return BIN_CAPACITY; // Assume empty if sensor times out

  float dist = (duration * 0.0343) / 2.0;
  return constrain(dist, 2, BIN_CAPACITY);
}

float calculateFillLevel(float distance) {
  // Logic: Closer to sensor (0cm) = 100% full. Far from sensor (30cm) = 0% full.
  float fill = ((float)(BIN_CAPACITY - distance) / BIN_CAPACITY) * 100.0;
  return constrain(fill, 0, 100);
}