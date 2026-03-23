from flask import Flask, request, send_from_directory, jsonify
from flask_cors import CORS
from flask_socketio import SocketIO, emit
import os
import sqlite3
from datetime import datetime


app = Flask(__name__)
CORS(app)
# 1. Setup Flask & SocketIO
app = Flask(__name__, static_folder="web/dist", static_url_path="")
socketio = SocketIO(app, cors_allowed_origins="*")
DATABASE = 'data.db'

# 2. Database Initialization
def init_db():
    with sqlite3.connect(DATABASE) as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS bins (
                binId TEXT PRIMARY KEY,
                fillLevel REAL,
                status TEXT,
                lastUpdated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        conn.commit()

init_db()

# 3. ROUTES
@app.route("/", methods=["GET"])
def home():
    return send_from_directory(app.static_folder, "index.html")

@app.route("/bins", methods=["GET"])
def get_bins():
    try:
        with sqlite3.connect(DATABASE) as conn:
            conn.row_factory = sqlite3.Row
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM bins")
            return jsonify([dict(row) for row in cursor.fetchall()]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/receive-data", methods=["POST"])
def receive_data():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data"}), 400

        # 1. Extract values
        raw_id = data.get('binId', 'Bin-01')
        fill_level = float(data.get('fillLevel', 0.0))
        
        # 2. MATCH FRONTEND STATUS:
        # If fill level is high, force status to 'Full' so the Overview Alert triggers
        status = 'Full' if fill_level > 80 else 'Operational'

        # 3. CLEAN ID: Ensures "Bin-01" becomes "1" to match your Overview state
        clean_id = str(raw_id).replace('Bin-0', '').replace('Bin-', '').lstrip('0')
        if not clean_id: clean_id = "1" # Default fallback

        # 4. Database Update with a standard timestamp
        now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        with sqlite3.connect(DATABASE) as conn:
            cursor = conn.cursor()
            # We use the clean_id here so the DB matches the Frontend
            cursor.execute('''
                INSERT INTO bins (binId, fillLevel, status, lastUpdated)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(binId) DO UPDATE SET
                    fillLevel=excluded.fillLevel,
                    status=excluded.status,
                    lastUpdated=excluded.lastUpdated
            ''', (clean_id, fill_level, status, now))
            conn.commit()

        # 5. Emit to Dashboard
        # This sends the "clean" data that Overview.tsx is listening for
        socketio.emit("sensor_update", {
            "binId": clean_id, 
            "fillLevel": fill_level, 
            "status": status
        })
        
        print(f"✅ Overview Sync: Bin #{clean_id} is {status} ({fill_level}%)")
        return jsonify({"message": "Success", "id": clean_id}), 200

    except Exception as e:
        print(f"❌ Backend Error: {e}")
        return jsonify({"error": str(e)}), 500

# 4. CATCH-ALL
@app.route("/<path:path>", methods=["GET"])
def serve_static(path):
    if path.startswith("bins") or path.startswith("receive-data"):
         return jsonify({"error": "Route not found"}), 404
    file_path = os.path.join(app.static_folder, path)
    if os.path.exists(file_path) and os.path.isfile(file_path):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, "index.html")

if __name__ == "__main__":
    # host='0.0.0.0' allows devices on your Wi-Fi (like your phone) to connect
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)