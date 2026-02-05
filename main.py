from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

# --- DATOS ---
celulares = [
    {"id": "1", "nombre": "samsung", "gama": "alta"},
    {"id": "2", "nombre": "alcatel", "gama": "baja"}
]

clientes = [
    {"id": "1", "nombre": "Ana", "contacto": "2563623"},
    {"id": "2", "nombre": "Juan", "contacto": "3336563"}
]

proveedores = [
    {"id": "1", "nombre": "MEGA-CEL", "ciudad": "Cali"},
    {"id": "2", "nombre": "DONCELL", "ciudad": "Bogotá"}
]

# ENDPOINTS PARA CELULARES

@app.route("/celulares", methods=["GET"])
def get_celulares():
    return jsonify(celulares), 200

@app.route("/celulares", methods=["POST"])
def post_celulares():
    nuevo = request.get_json()
    celulares.append(nuevo)
    return jsonify({"mensaje": "Celular creado"}), 201

@app.route("/celulares/<id>", methods=["PUT"])
def put_celular(id):
    item = next((c for c in celulares if c["id"] == str(id)), None)
    if item:
        item.update(request.get_json())
        return jsonify({"mensaje": "Celular actualizado"}), 200
    return jsonify({"error": "No encontrado"}), 404

@app.route("/celulares/<id>", methods=["DELETE"])
def delete_celular(id):
    global celulares
    celulares = [c for c in celulares if c["id"] != str(id)]
    return jsonify({"mensaje": f"Celular {id} eliminado"}), 200

# ENDPOINTS PARA CLIENTES

@app.route("/clientes", methods=["GET"])
def get_clientes():
    return jsonify(clientes), 200

@app.route("/clientes", methods=["POST"])
def post_clientes():
    nuevo = request.get_json()
    clientes.append(nuevo)
    return jsonify({"mensaje": "Cliente registrado"}), 201

@app.route("/clientes/<id>", methods=["DELETE"])
def delete_cliente(id):
    global clientes
    clientes = [c for c in clientes if c["id"] != str(id)]
    return jsonify({"mensaje": f"Cliente {id} eliminado"}), 200

# ENDPOINTS PARA PROVEEDORES

@app.route("/proveedores", methods=["GET"])
def get_proveedores():
    return jsonify(proveedores), 200

@app.route("/proveedores", methods=["POST"])
def post_proveedores():
    nuevo = request.get_json()
    proveedores.append(nuevo)
    return jsonify({"mensaje": "Proveedor añadido"}), 201

@app.route("/proveedores/<id>", methods=["DELETE"])
def delete_proveedor(id):
    global proveedores
    proveedores = [p for p in proveedores if p["id"] != str(id)]
    return jsonify({"mensaje": f"Proveedor {id} eliminado"}), 200

# --- INICIO ---
@app.route("/")
def home():
    return render_template("index.html")

if __name__ == "__main__":
    app.run(debug=True)