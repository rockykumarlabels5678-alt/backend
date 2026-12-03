import re
from flask import Flask,request,jsonify

app=Flask(__name__)

EMAIL_REGEX=r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'

@app.route('/register',methods=['POST'])
def register_student():
    data = request.get_json()

    if not data:
        return jsonify({"error":"Missing request body"}),404

    name = data.get('name')
    email=data.get('email')

    if not name or not email:
        return jsonify({"error":"both'name' and 'email' fields are required"}),404

    if not re.match(EMAIL_REGEX,email):
        return jsonify({"error":"invalid email format"}),404

    return jsonify({
        "message":"Student registered successfully!",
        "student":{
            "name":name,
            "email":email
        }
    }),201

if __name__=='__main__':
    app.run(debug=True)