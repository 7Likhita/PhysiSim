
from flask import Blueprint, request, jsonify, session
from werkzeug.security import generate_password_hash, check_password_hash
from mysql.connector import Error
from database import get_db_connection

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not name or not email or len(password) < 8:
        return jsonify({
            "success": False,
            "message": "Enter your name, email, and a password of at least 8 characters."
        }), 400

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT student_id FROM students WHERE email = %s",
            (email,)
        )

        if cursor.fetchone():
            return jsonify({
                "success": False,
                "message": "An account with this email already exists."
            }), 409

        password_hash = generate_password_hash(password)

        cursor.execute(
            """
            INSERT INTO students (name, email, password_hash)
            VALUES (%s, %s, %s)
            """,
            (name, email, password_hash)
        )

        conn.commit()
        student_id = cursor.lastrowid

        session.clear()
        session["student_id"] = student_id

        return jsonify({
            "success": True,
            "user": {
                "id": student_id,
                "name": name,
                "email": email,
                "class": "Class 10"
            }
        }), 201

    except Error:
        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": "Could not create account. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT student_id, name, email, password_hash
            FROM students
            WHERE email = %s
            """,
            (email,)
        )

        student = cursor.fetchone()

        if not student or not check_password_hash(
            student["password_hash"], password
        ):
            return jsonify({
                "success": False,
                "message": "Invalid email or password."
            }), 401

        session.clear()
        session["student_id"] = student["student_id"]

        return jsonify({
            "success": True,
            "user": {
                "id": student["student_id"],
                "name": student["name"],
                "email": student["email"],
                "class": "Class 10"
            }
        })

    except Error:
        return jsonify({
            "success": False,
            "message": "Login failed. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


@auth_bp.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"success": True})


@auth_bp.route("/me", methods=["GET"])
def current_user():
    student_id = session.get("student_id")

    if not student_id:
        return jsonify({"success": False}), 401

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT student_id, name, email
            FROM students
            WHERE student_id = %s
            """,
            (student_id,)
        )

        student = cursor.fetchone()

        if not student:
            session.clear()
            return jsonify({"success": False}), 401

        return jsonify({
            "success": True,
            "user": {
                "id": student["student_id"],
                "name": student["name"],
                "email": student["email"],
                "class": "Class 10"
            }
        })

    except Error:
        return jsonify({"success": False}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

@auth_bp.route("/quiz-results", methods=["POST"])
def save_quiz_result():
    student_id = session.get("student_id")

    if not student_id:
        return jsonify({
            "success": False,
            "message": "Please log in first."
        }), 401

    data = request.get_json(silent=True) or {}

    try:
        experiment_id = int(data.get("experimentId"))
        score = int(data.get("score"))
        total = int(data.get("total"))
        test_type = data.get("testType")

        if test_type not in ("preTest", "postTest"):
            raise ValueError()

        if total <= 0 or score < 0 or score > total:
            raise ValueError()

    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "Invalid quiz result data."
        }), 400

    percentage = round((score / total) * 100, 2)

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO quiz_results
            (student_id, experiment_id, test_type,
             score, total_questions, percentage)
            VALUES (%s, %s, %s, %s, %s, %s)
            """,
            (
                student_id,
                experiment_id,
                test_type,
                score,
                total,
                percentage
            )
        )

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Quiz result saved successfully."
        })

    except Error:
        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": "Could not save quiz result."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

@auth_bp.route("/reset-password", methods=["POST"])
def reset_password():
    data = request.get_json(silent=True) or {}

    email = (data.get("email") or "").strip().lower()
    new_password = data.get("newPassword") or ""

    if not email or len(new_password) < 8:
        return jsonify({
            "success": False,
            "message": "Enter a valid email and a password of at least 8 characters."
        }), 400

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT student_id FROM students WHERE email = %s",
            (email,)
        )

        student = cursor.fetchone()

        if not student:
            return jsonify({
                "success": False,
                "message": "No student account found with this email."
            }), 404

        new_password_hash = generate_password_hash(new_password)

        cursor.execute(
            """
            UPDATE students
            SET password_hash = %s
            WHERE student_id = %s
            """,
            (new_password_hash, student["student_id"])
        )

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Password updated successfully. You can now log in."
        })

    except Error:
        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": "Could not reset password. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
