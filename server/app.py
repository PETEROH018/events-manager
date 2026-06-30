from flask import Flask,jsonify,request
from flask_cors import CORS
from data import events,Event

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*", "methods": ["GET", "POST", "PATCH", "DELETE", "OPTIONS"]}})

@app.route("/")
def home():
    return "Welcome to events manager"

@app.route("/events",methods = ['GET'])
def get_events():
    all_events = [event.to_dict() for event in events]
    if all_events:
        return jsonify(all_events),200
    else:
        return f"No events to show at the moment",404

@app.route("/events/<int:event_id>",methods = ['GET'])
def get_event(event_id):
    selected_event = next((event for event in events if event.id == event_id),None)
    if selected_event:
        return jsonify(selected_event.to_dict())
    else:
        return f'No event with id: {event_id}'
@app.route("/events",methods=["POST"])
def add_event():
    data = request.get_json()
    id = max([event.id for event in events],default=0) + 1
    new_event = Event(id,data["title"])
    events.append(new_event)
    return jsonify(new_event.to_dict()),201

@app.route("/events/<int:event_id>",methods=["PATCH"])
def change_title(event_id):
    data = request.get_json()
    selected_event = next((event for event in events if event.id == event_id),None)
    if selected_event:
        selected_event.title = data["title"]
        return jsonify(selected_event.to_dict()),200
    else:
        return f"No event with id: {event_id}",404
    
@app.route("/events/<int:event_id>",methods=["DELETE"])
def delete_event(event_id):
    global events
    selected_event = next((event for event in events if event.id == event_id),None)
    if selected_event:
        events = [event for event in events if event.id != event_id]
        return jsonify(selected_event.to_dict()),200
    else:
        return f"No event with id: {event_id}",404


if __name__ == "__main__":
    app.run(debug = True)

