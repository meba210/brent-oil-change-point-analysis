from flask import Flask, jsonify
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allows React frontend to fetch data

# Load datasets
prices_df = pd.read_csv("../data/raw/BrentOilPrices.csv")
events_df = pd.read_csv("../data/events/oil_market_events.csv")

# Convert dates to string for JSON
prices_df["Date"] = pd.to_datetime(prices_df["Date"]).dt.strftime("%Y-%m-%d")
events_df["date"] = pd.to_datetime(events_df["date"]).dt.strftime("%Y-%m-%d")

# API endpoint for prices
@app.route("/prices")
def get_prices():
    return jsonify(prices_df.to_dict(orient="records"))

# API endpoint for events
@app.route("/events")
def get_events():
    return jsonify(events_df.to_dict(orient="records"))

if __name__ == "__main__":
    app.run(debug=True)
