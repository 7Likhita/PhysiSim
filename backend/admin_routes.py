
from flask import Blueprint, request, jsonify, session
from werkzeug.security import check_password_hash
from mysql.connector import Error
from database import get_db_connection

admin_bp = Blueprint("admin", __name__, url_prefix="/api/admin")


@admin_bp.route("/login", methods=["POST"])
def admin_login():
    data = request.get_json(silent=True) or {}

    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify({
            "success": False,
            "message": "Enter your email and password."
        }), 400

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT admin_id, name, email, password_hash
            FROM admin_users
            WHERE email = %s
            """,
            (email,)
        )

        admin = cursor.fetchone()

        if (
            not admin
            or not admin["password_hash"]
            or not check_password_hash(admin["password_hash"], password)
        ):
            return jsonify({
                "success": False,
                "message": "Invalid admin email or password."
            }), 401

        session.clear()
        session["admin_id"] = admin["admin_id"]

        return jsonify({
            "success": True,
            "admin": {
                "id": admin["admin_id"],
                "name": admin["name"],
                "email": admin["email"]
            }
        })

    except Error:
        return jsonify({
            "success": False,
            "message": "Admin login failed. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


@admin_bp.route("/logout", methods=["POST"])
def admin_logout():
    session.clear()
    return jsonify({"success": True})


@admin_bp.route("/me", methods=["GET"])
def current_admin():
    admin_id = session.get("admin_id")

    if not admin_id:
        return jsonify({"success": False}), 401

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT admin_id, name, email
            FROM admin_users
            WHERE admin_id = %s
            """,
            (admin_id,)
        )

        admin = cursor.fetchone()

        if not admin:
            session.clear()
            return jsonify({"success": False}), 401

        return jsonify({
            "success": True,
            "admin": {
                "id": admin["admin_id"],
                "name": admin["name"],
                "email": admin["email"]
            }
        })

    except Error:
        return jsonify({"success": False}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

@admin_bp.route("/students", methods=["GET"])
def get_students():
    if not session.get("admin_id"):
        return jsonify({
            "success": False,
            "message": "Admin login required."
        }), 401

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT student_id, name, email, created_at
            FROM students
            ORDER BY created_at DESC
        """)

        students = cursor.fetchall()

        return jsonify({
            "success": True,
            "total_students": len(students),
            "students": students
        })

    except Error:
        return jsonify({
            "success": False,
            "message": "Unable to fetch students."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

@admin_bp.route("/quiz-results", methods=["GET"])
def get_quiz_results():
    if not session.get("admin_id"):
        return jsonify({
            "success": False,
            "message": "Admin login required."
        }), 401

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT
                qr.quiz_result_id,
                qr.student_id,
                s.name AS student_name,
                s.email AS student_email,
                qr.experiment_id,
                qr.test_type,
                qr.score,
                qr.total_questions,
                qr.percentage,
                qr.completed_at
            FROM quiz_results qr
            JOIN students s
                ON qr.student_id = s.student_id
            ORDER BY qr.completed_at DESC
        """)

        results = cursor.fetchall()

        return jsonify({
            "success": True,
            "total_attempts": len(results),
            "results": results
        })

    except Error:
        return jsonify({
            "success": False,
            "message": "Unable to fetch quiz results."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
# ==========================================
# STUDENT PERFORMANCE ANALYTICS
# ==========================================

@admin_bp.route("/students/<int:student_id>/performance", methods=["GET"])
def get_student_performance(student_id):

    if not session.get("admin_id"):
        return jsonify({
            "success": False,
            "message": "Admin login required."
        }), 401

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        # 1. Get student details
        cursor.execute("""
            SELECT student_id, name, email, created_at
            FROM students
            WHERE student_id = %s
        """, (student_id,))

        student = cursor.fetchone()

        if not student:
            return jsonify({
                "success": False,
                "message": "Student not found."
            }), 404

        # 2. Get all seven experiments
        cursor.execute("""
            SELECT experiment_id, experiment_name
            FROM experiments
            ORDER BY experiment_id
        """)

        experiments = cursor.fetchall()

        # 3. Get every pre-test and post-test attempt
        cursor.execute("""
            SELECT
                quiz_result_id,
                experiment_id,
                test_type,
                score,
                total_questions,
                percentage,
                completed_at
            FROM quiz_results
            WHERE student_id = %s
            ORDER BY completed_at ASC, quiz_result_id ASC
        """, (student_id,))

        quiz_attempts = cursor.fetchall()

        # 4. Get every experiment attempt and its saved result
        cursor.execute("""
            SELECT
                ea.attempt_id,
                ea.experiment_id,
                ea.status AS attempt_status,
                ea.created_at AS attempt_created_at,
                er.result_id,
                er.average_resistance,
                er.theoretical_resistance,
                er.accuracy_percentage,
                er.result_status,
                er.created_at AS result_created_at
            FROM experiment_attempts ea
            LEFT JOIN experiment_results er
                ON er.attempt_id = ea.attempt_id
            WHERE ea.student_id = %s
            ORDER BY ea.created_at ASC, ea.attempt_id ASC
        """, (student_id,))

        experiment_attempts = cursor.fetchall()

        # 5. Get observations for this student's attempts
        cursor.execute("""
            SELECT
                o.observation_id,
                o.attempt_id,
                o.reading_number,
                o.voltage,
                o.current
            FROM observations o
            INNER JOIN experiment_attempts ea
                ON ea.attempt_id = o.attempt_id
            WHERE ea.student_id = %s
            ORDER BY o.attempt_id ASC, o.reading_number ASC
        """, (student_id,))

        observations = cursor.fetchall()

        return jsonify({
            "success": True,
            "student": student,
            "experiments": experiments,
            "quiz_attempts": quiz_attempts,
            "experiment_attempts": experiment_attempts,
            "observations": observations
        })

    except Error as error:
        print("Student performance analytics error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to fetch student performance."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn:
            conn.close()
# ==========================================
# ADMIN QUIZ QUESTION MANAGEMENT
# ==========================================

@admin_bp.route("/quiz-questions", methods=["GET"])
def get_quiz_questions():

    if not session.get("admin_id"):
        return jsonify({
            "success": False,
            "message": "Admin login required."
        }), 401

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        experiment_id = request.args.get("experiment_id")
        question_type = request.args.get("question_type")

        query = """
            SELECT
                question_id,
                experiment_id,
                topic,
                question_type,
                question_text,
                option_a,
                option_b,
                option_c,
                option_d,
                correct_answer,
                explanation
            FROM quiz_questions
            WHERE 1 = 1
        """

        params = []

        if experiment_id:
            query += " AND experiment_id = %s"
            params.append(experiment_id)

        if question_type:
            if question_type not in ("pre-test", "post-test"):
                return jsonify({
                    "success": False,
                    "message": "Invalid question type."
                }), 400

            query += " AND question_type = %s"
            params.append(question_type)

        query += """
            ORDER BY experiment_id, question_type, question_id
        """

        cursor.execute(query, tuple(params))
        questions = cursor.fetchall()

        return jsonify({
            "success": True,
            "total_questions": len(questions),
            "questions": questions
        })

    except Error:
        return jsonify({
            "success": False,
            "message": "Unable to fetch quiz questions."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
# ==========================================
# ADD A NEW QUIZ QUESTION
# ==========================================

@admin_bp.route("/quiz-questions", methods=["POST"])
def add_quiz_question():

    if not session.get("admin_id"):
        return jsonify({
            "success": False,
            "message": "Admin login required."
        }), 401

    data = request.get_json(silent=True) or {}

    try:
        experiment_id = int(data.get("experiment_id"))
        topic = (data.get("topic") or "").strip()
        question_type = data.get("question_type")
        question_text = (data.get("question_text") or "").strip()

        option_a = (data.get("option_a") or "").strip()
        option_b = (data.get("option_b") or "").strip()
        option_c = (data.get("option_c") or "").strip()
        option_d = (data.get("option_d") or "").strip()

        correct_answer = (data.get("correct_answer") or "").upper()
        explanation = (data.get("explanation") or "").strip()

        if (
            experiment_id <= 0
            or not topic
            or question_type not in ("pre-test", "post-test")
            or not question_text
            or not option_a
            or not option_b
            or not option_c
            or not option_d
            or correct_answer not in ("A", "B", "C", "D")
        ):
            raise ValueError()

    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "Please provide valid question details."
        }), 400

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO quiz_questions
            (
                experiment_id,
                topic,
                question_type,
                question_text,
                option_a,
                option_b,
                option_c,
                option_d,
                correct_answer,
                explanation
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                experiment_id,
                topic,
                question_type,
                question_text,
                option_a,
                option_b,
                option_c,
                option_d,
                correct_answer,
                explanation
            )
        )

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Quiz question added successfully.",
            "question_id": cursor.lastrowid
        })

    except Error:
        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": "Unable to add quiz question."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
# ==========================================
# EDIT AN EXISTING QUIZ QUESTION
# ==========================================

@admin_bp.route("/quiz-questions/<int:question_id>", methods=["PUT"])
def update_quiz_question(question_id):

    if not session.get("admin_id"):
        return jsonify({
            "success": False,
            "message": "Admin login required."
        }), 401

    data = request.get_json(silent=True) or {}

    try:
        experiment_id = int(data.get("experiment_id"))
        topic = (data.get("topic") or "").strip()
        question_type = data.get("question_type")
        question_text = (data.get("question_text") or "").strip()

        option_a = (data.get("option_a") or "").strip()
        option_b = (data.get("option_b") or "").strip()
        option_c = (data.get("option_c") or "").strip()
        option_d = (data.get("option_d") or "").strip()

        correct_answer = (data.get("correct_answer") or "").upper()
        explanation = (data.get("explanation") or "").strip()

        if (
            experiment_id <= 0
            or not topic
            or question_type not in ("pre-test", "post-test")
            or not question_text
            or not option_a
            or not option_b
            or not option_c
            or not option_d
            or correct_answer not in ("A", "B", "C", "D")
        ):
            raise ValueError()

    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "Please provide valid question details."
        }), 400

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            UPDATE quiz_questions
            SET
                experiment_id = %s,
                topic = %s,
                question_type = %s,
                question_text = %s,
                option_a = %s,
                option_b = %s,
                option_c = %s,
                option_d = %s,
                correct_answer = %s,
                explanation = %s
            WHERE question_id = %s
            """,
            (
                experiment_id,
                topic,
                question_type,
                question_text,
                option_a,
                option_b,
                option_c,
                option_d,
                correct_answer,
                explanation,
                question_id
            )
        )

        if cursor.rowcount == 0:
            return jsonify({
                "success": False,
                "message": "Question not found."
            }), 404

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Quiz question updated successfully."
        })

    except Error:
        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": "Unable to update quiz question."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
# ==========================================
# DELETE AN EXISTING QUIZ QUESTION
# ==========================================

@admin_bp.route("/quiz-questions/<int:question_id>", methods=["DELETE"])
def delete_quiz_question(question_id):

    if not session.get("admin_id"):
        return jsonify({
            "success": False,
            "message": "Admin login required."
        }), 401

    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            DELETE FROM quiz_questions
            WHERE question_id = %s
            """,
            (question_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({
                "success": False,
                "message": "Question not found."
            }), 404

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Quiz question deleted successfully."
        })

    except Error:
        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": "Unable to delete quiz question."
        }), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
