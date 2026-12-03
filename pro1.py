from flask import Flask, jsonify

app = Flask(__name__)

users = [
    {"id": 1, "name": "Rahul", "email": "rahul@gmail.com"},
    {"id": 2, "name": "Sneha", "email": "sneha@gmail.com"},
    {"id": 3, "name": "Amit", "email": "amit@gmail.com"},
    {"id": 4, "name": "Priya", "email": "priya@gmail.com"},
    {"id": 5, "name": "Kiran", "email": "kiran@gmail.com"}
]

@app.route('/users')
def get_users():
    return jsonify(users)

@app.route('/users/<int:id>')
def get_user(id):
    for user in users:
        if user["id"] == id:
            return jsonify(user)
    return jsonify({"message": "User not found"}), 404

if __name__ == "__main__":
    app.run(debug=True)
