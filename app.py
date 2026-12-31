import sqlite3                                    # DB(SQLite)를 다루는 기능. Python에 들어 있음
from flask import Flask, jsonify, request         # Flask: 서버, jsonify: JSON으로 바꾸기, request: 받은 요청

app = Flask(__name__, static_url_path="")         # 서버 만들기. static 폴더의 파일을 /style.css처럼 열리게 함
app.json.ensure_ascii = False                     # 한글을 그대로 보내기


# DB에 연결하는 함수. DB를 쓸 때마다 부른다
def connect():
    conn = sqlite3.connect("expenses.db")         # DB 파일 열기. 없으면 서버를 실행한 폴더에 새로 만듦
    conn.row_factory = sqlite3.Row                # 결과를 name, amount 같은 칸 이름으로 다루기
    return conn                                   # 연결을 돌려주기


# 서버가 켜질 때 한 번 실행: 표 준비하기
with connect() as conn:                           # 안의 작업이 성공하면 저장, 오류가 나면 취소
    conn.execute("""
        CREATE TABLE IF NOT EXISTS expenses (     -- expenses 표가 없으면 만들기
            id INTEGER PRIMARY KEY,               -- 줄마다 자동으로 붙는 고유 번호
            name TEXT NOT NULL,                   -- 항목 이름: 글자, 빈 값 금지
            amount INTEGER NOT NULL               -- 금액: 정수, 빈 값 금지
        )
    """)


# 첫 화면: http://127.0.0.1:5000/ 으로 접속했을 때
@app.get("/")
def home():
    return app.send_static_file("index.html")     # static 폴더의 index.html 보내기


# 조회: 지출 목록을 달라는 요청(GET)
@app.get("/api/expenses")
def get_expenses():
    with connect() as conn:
        rows = conn.execute("SELECT * FROM expenses").fetchall()   # 표의 모든 줄 가져오기
    return jsonify([dict(row) for row in rows])   # 각 줄을 {이름: 값} 형태로 바꿔 JSON으로 보내기


# 추가: 지출을 저장해 달라는 요청(POST)
@app.post("/api/expenses")
def add_expense():
    data = request.get_json()                     # 브라우저가 보낸 데이터 읽기
    with connect() as conn:
        conn.execute(
            "INSERT INTO expenses (name, amount) VALUES (?, ?)",   # 한 줄 추가. ?는 값이 들어갈 자리
            (data["name"], data["amount"])        # ? 자리에 차례로 들어갈 값
        )
    return jsonify({"ok": True}), 201             # 성공했다고 알리기. 201은 "새로 만들었음"


# 삭제: 모두 지워 달라는 요청(DELETE)
@app.delete("/api/expenses")
def clear_expenses():
    with connect() as conn:
        conn.execute("DELETE FROM expenses")      # 표의 모든 줄 지우기. 표 자체는 남음
    return jsonify({"ok": True})


if __name__ == "__main__":                        # 이 파일을 직접 실행했을 때만
    app.run(port=5000)                            # 5000번 포트에서 서버 켜기