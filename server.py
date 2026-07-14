#!/usr/bin/env python3
import http.server
import socketserver
import json
import os
import sys

PORT = 8000
DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
DOCS_DIR = os.path.join(DATA_DIR, "documents")
HISTORY_PATH = os.path.join(DATA_DIR, "history.json")

# Valores por defecto para inicialización
DEFAULT_CHECKLIST = [
    {
        "id": "claro-logo",
        "category": "Gráfico",
        "name": "Logotipo Claro Oficial",
        "description": "El logotipo de Claro debe estar visible, sin deformaciones, ubicado preferentemente en la esquina superior derecha o inferior derecha, y respetar el fondo rojo o blanco reglamentario.",
        "active": True
    },
    {
        "id": "claro-colors",
        "category": "Gráfico",
        "name": "Paleta Cromática de Marca",
        "description": "Uso de los colores oficiales de Claro: Rojo (#EE122B), Negro, Blanco y Gris. Se deben evitar degradados no autorizados en fondos corporativos.",
        "active": True
    },
    {
        "id": "claro-typography",
        "category": "Gráfico",
        "name": "Tipografía Oficial",
        "description": "El texto del mensaje principal y secundarios debe utilizar la tipografía de marca (Claro Sans u Outfit en su defecto).",
        "active": True
    },
    {
        "id": "osiptel-identification",
        "category": "OSIPTEL",
        "name": "Razón Social e Identificación",
        "description": "Toda publicidad de Claro debe contener de forma clara y visible la denominación social 'América Móvil Perú S.A.C.' o la marca 'Claro'.",
        "active": True
    },
    {
        "id": "osiptel-tariffs",
        "category": "OSIPTEL",
        "name": "Exhibición Legible de Tarifas",
        "description": "Los precios de planes prepago, postpago o equipos deben mostrarse de forma legible, detallando si incluye IGV y la moneda nacional (Soles - S/).",
        "active": True
    },
    {
        "id": "osiptel-conditions",
        "category": "OSIPTEL",
        "name": "Restricciones y Cobertura",
        "description": "Debe indicarse la frase 'Sujeto a cobertura y facilidades técnicas' en las legales y cualquier restricción crítica del plan ofertado.",
        "active": True
    },
    {
        "id": "indecopi-validity",
        "category": "INDECOPI",
        "name": "Vigencia de la Promoción",
        "description": "Se debe especificar la vigencia exacta de la promoción indicando el día, mes y año de inicio, así como el término, o el stock mínimo disponible (ej: Stock mínimo: 50 unidades).",
        "active": True
    },
    {
        "id": "indecopi-double-price",
        "category": "INDECOPI",
        "name": "Precios en Soles y Dólares",
        "description": "Si se muestra el precio en dólares americanos ($), obligatoriamente debe mostrarse el precio en Soles (S/) en el mismo tamaño y destaque, además de indicar el tipo de cambio.",
        "active": True
    },
    {
        "id": "indecopi-clear-terms",
        "category": "INDECOPI",
        "name": "Términos y Condiciones Legales",
        "description": "Los textos legales de discalimers deben tener un tamaño mínimo de letra (generalmente no menor a 3% de la altura total de la pieza) y un contraste que permita su lectura sin dificultad.",
        "active": True
    }
]

DEFAULT_DOCUMENTS = [
    {
        "id": "claro_branding.txt",
        "title": "claro_branding.txt",
        "content": """DIRECTRICES DE MARCA CLARO PERÚ
1. LOGOTIPO: El logo de Claro consta de la palabra 'Claro' en tipografía propietaria con una esfera roja de fondo o la tipografía en color rojo sobre fondo blanco.
2. ESPACIO DE RESPETO: El logotipo debe mantener un área libre a su alrededor de al menos el 50% de su altura. No se permite invadir esta área con textos u otros logos.
3. PALETA DE COLORES: 
   - Rojo Claro: Pantone 485 C (#EE122B)
   - Negro: #1D1D1D
   - Blanco: #FFFFFF
   - Gris Claro: #F4F4F4
4. TIPOGRAFÍA: Claro Sans es la fuente institucional. En su defecto para medios digitales de baja resolución se puede usar Outfit o Arial. Está prohibido el uso de tipografías decorativas o góticas para textos normativos."""
    },
    {
        "id": "osiptel_regulations.txt",
        "title": "osiptel_regulations.txt",
        "content": """COMPENDIO DE NORMAS DE PUBLICIDAD OSIPTEL (PERÚ)
1. IDENTIFICACIÓN DE OPERADOR: Todo anuncio de servicios móviles o fijos debe identificar al operador como 'América Móvil Perú S.A.C.' o usar claramente la marca comercial registrada 'Claro'.
2. TRANSPARENCIA EN TARIFAS: Las tarifas de telecomunicaciones deben indicarse en moneda nacional (Soles - S/) e incluir todos los impuestos de ley (IGV). Si se indica una tarifa de promoción, se debe especificar el precio regular posterior.
3. COBERTURA: Es obligatorio consignar la advertencia 'Servicio sujeto a cobertura y facilidades técnicas' en piezas donde se promocionen altas velocidades (Fibra, 5G) o coberturas específicas.
4. TEXTOS LEGALES: Los legales vinculados a planes de telefonía e internet móvil deben detallar la cantidad de GB de alta velocidad y la velocidad de degradación si aplica."""
    },
    {
        "id": "indecopi_regulations.txt",
        "title": "indecopi_regulations.txt",
        "content": """NORMAS DE PROTECCIÓN AL CONSUMIDOR Y COMPETENCIA DESLEAL (INDECOPI PERÚ)
1. PUBLICIDAD DE PROMOCIONES: Todo anuncio que publicite una promoción de ventas debe indicar de forma clara y destacada:
   - Su vigencia (fecha de inicio y fecha de fin, ej: 'Válido del 01/07/2026 al 31/07/2026').
   - El stock de productos disponibles si es limitado (ej: 'Stock mínimo: 10 unidades').
2. PRECIOS VINCULANTES: El precio publicitado debe ser el precio final. Está prohibido anunciar un precio que no incluya cargos obligatorios.
3. DOBLE MONEDA: De conformidad con el Código de Protección al Consumidor, si los precios se expresan en moneda extranjera (dólares), deben mostrarse también en moneda nacional (soles), con iguales caracteres, tamaño y relevancia.
4. TEXTOS DE PIE DE PÁGINA (LEGALES): El tamaño de la letra de los textos legales no debe dificultar la lectura. INDECOPI sanciona la 'letra chica' ilegible. El contraste debe ser alto (ej: letras blancas sobre fondo gris oscuro, no gris claro sobre blanco)."""
    }
]

DEFAULT_SETTINGS = {
    "mode": "demo",
    "provider": "gemini",
    "apiKey": "",
    "geminiModel": "gemini-2.5-flash",
    "openaiModel": "gpt-4o",
    "systemPrompt": """Eres un experto auditor de piezas gráficas publicitarias para la empresa Claro Perú.
Tu tarea es validar la imagen publicitaria subida contra el checklist interno de pautas gráficas y normativas legales (OSIPTEL e INDECOPI).

Analiza rigurosamente la imagen y los textos contenidos en ella. Debes responder estrictamente en formato JSON utilizando el esquema indicado."""
}

def init_db():
    os.makedirs(DOCS_DIR, exist_ok=True)
    
    # Inicializar checklist.json
    checklist_path = os.path.join(DATA_DIR, "checklist.json")
    if not os.path.exists(checklist_path):
        with open(checklist_path, "w", encoding="utf-8") as f:
            json.dump(DEFAULT_CHECKLIST, f, indent=4, ensure_ascii=False)
            
    # Inicializar settings.json
    settings_path = os.path.join(DATA_DIR, "settings.json")
    if not os.path.exists(settings_path):
        with open(settings_path, "w", encoding="utf-8") as f:
            json.dump(DEFAULT_SETTINGS, f, indent=4, ensure_ascii=False)
            
    # Inicializar history.json
    if not os.path.exists(HISTORY_PATH):
        with open(HISTORY_PATH, "w", encoding="utf-8") as f:
            json.dump([], f, indent=4, ensure_ascii=False)
            
    # Inicializar documentos normativos
    for doc in DEFAULT_DOCUMENTS:
        doc_path = os.path.join(DOCS_DIR, doc["title"])
        if not os.path.exists(doc_path):
            with open(doc_path, "w", encoding="utf-8") as f:
                f.write(doc["content"])

class ClaroValidatorHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Habilitar CORS
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        # Manejo de Endpoints de la API
        if self.path == '/api/status':
            self.send_json({"status": "ok", "message": "Claro Validator backend running successfully"})
            
        elif self.path == '/api/checklist':
            checklist_path = os.path.join(DATA_DIR, "checklist.json")
            if os.path.exists(checklist_path):
                with open(checklist_path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                self.send_json(data)
            else:
                self.send_json(DEFAULT_CHECKLIST)
                
        elif self.path == '/api/documents':
            docs = []
            if os.path.exists(DOCS_DIR):
                for filename in sorted(os.listdir(DOCS_DIR)):
                    if filename.endswith(".txt") or filename.endswith(".md"):
                        filepath = os.path.join(DOCS_DIR, filename)
                        with open(filepath, "r", encoding="utf-8") as f:
                            content = f.read()
                        docs.append({
                            "id": filename.lower().replace(" ", "_"),
                            "title": filename,
                            "content": content
                        })
            if not docs:
                docs = DEFAULT_DOCUMENTS
            self.send_json(docs)
            
        elif self.path == '/api/settings':
            settings_path = os.path.join(DATA_DIR, "settings.json")
            if os.path.exists(settings_path):
                with open(settings_path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                self.send_json(data)
            else:
                self.send_json(DEFAULT_SETTINGS)
                
        elif self.path == '/api/history':
            if os.path.exists(HISTORY_PATH):
                with open(HISTORY_PATH, "r", encoding="utf-8") as f:
                    data = json.load(f)
                self.send_json(data)
            else:
                self.send_json([])
        else:
            # Servir archivo estático regular
            super().do_GET()

    def do_PUT(self):
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length).decode('utf-8')
        
        try:
            data = json.loads(body)
        except json.JSONDecodeError:
            self.send_error(400, "Invalid JSON body")
            return

        if self.path == '/api/checklist':
            checklist_path = os.path.join(DATA_DIR, "checklist.json")
            with open(checklist_path, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=4, ensure_ascii=False)
            self.send_json({"success": True, "message": "Checklist actualizado"})
            
        elif self.path == '/api/documents':
            # Reescribir directorio de documentos para sincronizar
            if os.path.exists(DOCS_DIR):
                for filename in os.listdir(DOCS_DIR):
                    filepath = os.path.join(DOCS_DIR, filename)
                    if os.path.isfile(filepath):
                        os.remove(filepath)
            
            # Escribir los nuevos documentos
            for doc in data:
                filepath = os.path.join(DOCS_DIR, doc["title"])
                with open(filepath, "w", encoding="utf-8") as f:
                    f.write(doc["content"])
            self.send_json({"success": True, "message": "Documentos actualizados"})
            
        elif self.path == '/api/settings':
            settings_path = os.path.join(DATA_DIR, "settings.json")
            with open(settings_path, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=4, ensure_ascii=False)
            self.send_json({"success": True, "message": "Configuración actualizada"})
        elif self.path == '/api/history':
            with open(HISTORY_PATH, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=4, ensure_ascii=False)
            self.send_json({"success": True, "message": "Historial actualizado"})
        else:
            self.send_error(404, "Endpoint not found")

    def do_POST(self):
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length).decode('utf-8')

        if self.path == '/api/history':
            try:
                item = json.loads(body)
            except json.JSONDecodeError:
                self.send_error(400, "Invalid JSON body")
                return

            history = []
            if os.path.exists(HISTORY_PATH):
                with open(HISTORY_PATH, "r", encoding="utf-8") as f:
                    try:
                        history = json.load(f)
                    except Exception:
                        history = []
            
            history.insert(0, item) # Insertar al inicio (orden cronológico descendente)
            with open(HISTORY_PATH, "w", encoding="utf-8") as f:
                json.dump(history, f, indent=4, ensure_ascii=False)
            self.send_json({"success": True, "message": "Validación agregada al historial"})
            
        elif self.path == '/api/history/clear':
            with open(HISTORY_PATH, "w", encoding="utf-8") as f:
                json.dump([], f, indent=4, ensure_ascii=False)
            self.send_json({"success": True, "message": "Historial limpiado"})
            
        elif self.path == '/api/reset':
            # Restablecer a defaults eliminando y recreando
            try:
                import shutil
                if os.path.exists(DATA_DIR):
                    shutil.rmtree(DATA_DIR)
                init_db()
                self.send_json({"success": True, "message": "Base de datos restablecida"})
            except Exception as e:
                self.send_error(500, f"Error resetting DB: {str(e)}")
        else:
            self.send_error(404, "Endpoint not found")

    def send_json(self, data):
        response_bytes = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(response_bytes)))
        self.end_headers()
        self.wfile.write(response_bytes)

def run():
    init_db()
    
    # Habilitar reutilización de puerto
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(("", PORT), ClaroValidatorHandler) as httpd:
        print(f"===========================================================")
        print(f" Validador Claro Perú - Servidor Local Levantado (v1.1)")
        print(f" Servidor corriendo en: http://localhost:{PORT}")
        print(f" Presiona Ctrl+C para detener el servidor")
        print(f"===========================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nDeteniendo servidor...")
            httpd.server_close()
            sys.exit(0)

if __name__ == "__main__":
    run()
