import os
from flask import Flask, jsonify, send_from_directory, request, session
from pathlib import Path
from auth_routes import auth_bp
from admin_routes import admin_bp
from database import get_db_connection

app = Flask(__name__)

PROJECT_DIR = Path(__file__).resolve().parent.parent


@app.route("/")
def home():
    return send_from_directory(PROJECT_DIR, "index.html")


@app.route("/css/<path:filename>")
def css_files(filename):
    return send_from_directory(PROJECT_DIR / "css", filename)


@app.route("/js/<path:filename>")
def js_files(filename):
    return send_from_directory(PROJECT_DIR / "js", filename)


@app.route("/assets/<path:filename>")
def asset_files(filename):
    return send_from_directory(PROJECT_DIR / "assets", filename)


@app.route("/simulations/<path:filename>")
def simulation_files(filename):
    return send_from_directory(PROJECT_DIR / "simulations", filename)


# Session configuration
APP_ENV = os.getenv("APP_ENV", "development")

if APP_ENV == "production":
    app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]
else:
    app.config["SECRET_KEY"] = "local-development-secret-change-before-deployment"

app.config["SESSION_COOKIE_SECURE"] = APP_ENV == "production"
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"

# Register authentication routes
app.register_blueprint(auth_bp)
app.register_blueprint(admin_bp)


@app.route("/test")
def test():
    return jsonify({
        "status": "success",
        "message": "Flask is working correctly!"
    })


@app.route("/db-test")
def db_test():
    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT VERSION()")
        version = cursor.fetchone()[0]

        return jsonify({
            "status": "success",
            "message": "TiDB database connected successfully!",
            "database": f"physisim_db (MySQL {version})"
        })

        except Exception as e:
        app.logger.error("Database connection failed: %s", e)
        return jsonify({
            "status": "error",
            "message": "Database connection failed."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


@app.route("/api/experiments/observations", methods=["POST"])
def save_observations():
    if "student_id" not in session:
        return jsonify({
            "success": False,
            "message": "Please login first."
        }), 401

    data = request.get_json(silent=True) or {}
    readings = data.get("readings", [])
    exp_name = str(data.get("experiment_name") or "Ohm's Law")

    if not isinstance(readings, list) or not readings:
        return jsonify({
            "success": False,
            "message": "Please provide experiment readings."
        }), 400

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        # Find or create the experiment
        cursor.execute(
            "SELECT experiment_id FROM experiments WHERE experiment_name = %s",
            (exp_name,)
        )
        experiment = cursor.fetchone()

        if experiment:
            experiment_id = experiment[0]
        else:
            cursor.execute(
                "INSERT INTO experiments (experiment_name, description) VALUES (%s, %s)",
                (exp_name, f"Verification of {exp_name}")
            )
            experiment_id = cursor.lastrowid

        # Create an experiment attempt
        cursor.execute(
            """INSERT INTO experiment_attempts
               (student_id, experiment_id, status)
               VALUES (%s, %s, %s)""",
            (session["student_id"], experiment_id, "Started")
        )

        attempt_id = cursor.lastrowid

        # Save each observation
        for number, reading in enumerate(readings, start=1):
            voltage = float(reading["voltage"])
            current = float(reading["current"])

            if voltage <= 0 or current <= 0:
                raise ValueError("Voltage and current must be positive.")

            cursor.execute(
                """INSERT INTO observations
                   (attempt_id, reading_number, voltage, current)
                   VALUES (%s, %s, %s, %s)""",
                (attempt_id, number, voltage, current)
            )

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Observations saved successfully!",
            "attempt_id": attempt_id
        })

    except (ValueError, KeyError, TypeError):
        if conn:
            conn.rollback()
        return jsonify({
            "success": False,
            "message": "Please check the observation values."
        }), 400

    except Exception as e:
        if conn:
            conn.rollback()
        return jsonify({
            "success": False,
            "message": f"Unable to save observations: {e}"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


@app.route("/api/experiments/results", methods=["POST"])
def save_experiment_result():
    if "student_id" not in session:
        return jsonify({"success": False, "message": "Please login first."}), 401

    data = request.get_json(silent=True) or {}

    conn = None
    cursor = None

    try:
        attempt_id = int(data["attempt_id"])
        average = float(data["average_resistance"])
        theoretical = data.get("theoretical_resistance")
        accuracy = data.get("accuracy_percentage")
        status = str(data["result_status"])

        if theoretical is not None:
            theoretical = float(theoretical)

        if accuracy is not None:
            accuracy = float(accuracy)

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """SELECT attempt_id FROM experiment_attempts
               WHERE attempt_id = %s AND student_id = %s""",
            (attempt_id, session["student_id"])
        )

        if not cursor.fetchone():
            return jsonify({
                "success": False,
                "message": "Invalid experiment attempt."
            }), 404

        cursor.execute(
            """INSERT INTO experiment_results
               (attempt_id, average_resistance, theoretical_resistance,
                accuracy_percentage, result_status)
               VALUES (%s, %s, %s, %s, %s)""",
            (attempt_id, average, theoretical, accuracy, status)
        )

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Experiment result saved!"
        })

    except Exception as e:
        if conn:
            conn.rollback()
        return jsonify({
            "success": False,
            "message": f"Unable to save result: {e}"
        }), 400

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


if __name__ == "__main__":
    app.run(debug=False)
