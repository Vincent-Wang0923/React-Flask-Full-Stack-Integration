from flask import Flask, request
from flask_cors import CORS
app = Flask(__name__)
CORS(app)

@app.route('/api/task1', methods=['GET'])
def handle_task1():
    param1 = request.args.get('param1', '')
    return f'Parameter is {param1}'

@app.route('/api/task2', methods=['POST'])
def handle_task2():
    param_val = request.args.get('param', '')
    data = request.get_json()
    body_val = data.get('body', '') if data else ''
    return f'Body parameter is {body_val}, URL parameter is {param_val}'

if __name__ == '__main__':
    app.run(debug=True, port=5000)