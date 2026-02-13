from flask import Flask, render_template, request, jsonify
import pickle
import numpy as np

app = Flask(__name__)

# Load Model
try:
    model = pickle.load(open('model.pkl', 'rb'))
except FileNotFoundError:
    print("Error: File model.pkl tidak ditemukan! Pastikan sudah dijalankan di notebook.")

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        # Mengambil values dari JSON
        features = [float(x) for x in data.values()]
 
        if len(features) == 38:
            features.insert(0, 4521474530) # Dummy GameID

        final_features = [np.array(features)]
        
        # Prediksi
        prediction = model.predict(final_features)[0]
        probability = model.predict_proba(final_features)
        confidence = np.max(probability) * 100

        blue_gold_diff = features[18]   # Index 17 + 1
        blue_kills = features[6]        # Index 5 + 1
        red_kills = features[25]        # Index 24 + 1
        blue_dragons = features[10]     # Index 9 + 1
        
        analysis = []
        if prediction == 1: # Blue Win
            analysis.append(f"Keunggulan Gold Tim Blue sangat dominan.") if blue_gold_diff > 0 else analysis.append("Comeback ekonomi yang solid dari Tim Blue.")
            analysis.append(f"Unggul dalam pertempuran tim ({int(blue_kills)} Kills).") if blue_kills > red_kills else None
            analysis.append("Penguasaan Dragon memberikan buff permanen.") if blue_dragons > 0 else None
            if not analysis: analysis.append("Efisiensi farming minion lebih baik dari lawan.")
        else: # Red Win
            analysis.append("Defisit Gold terlalu besar untuk dibalikkan.") if blue_gold_diff < -1000 else None
            analysis.append(f"Kalah jumlah kill signifikan vs Tim Red.") if blue_kills < red_kills else None
            analysis.append("Gagal mengamankan objective map (Dragon/Herald).") if blue_dragons == 0 else None
            if not analysis: analysis.append("Kesalahan posisi di early game (10 menit awal).")

        return jsonify({
            'prediction': int(prediction),
            'confidence': f"{confidence:.2f}",
            'analysis': analysis
        })

    except Exception as e:
        print(f"Server Error: {e}")
        # Kirim error
        return jsonify({'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True)