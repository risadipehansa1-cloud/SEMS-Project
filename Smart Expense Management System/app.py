import cv2
import os
import sqlite3
import pytesseract
import re
from datetime import datetime
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

import numpy as np
from flask import Flask, request, jsonify, render_template, redirect
from PIL import Image
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, timedelta
from sklearn.linear_model import LinearRegression
import numpy as np

app = Flask(__name__)
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'instance', 'database.db')
app.config['UPLOAD_FOLDER'] = 'uploads'

db = SQLAlchemy(app)

@app.route("/")
def home():
    return render_template("splash_screen.html")

@app.route("/signup")
def signup():
    return render_template("signup.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/bill_details/<int:transaction_id>")
def bill_details(transaction_id):
    transaction = Transaction.query.get_or_404(transaction_id)

    return render_template("bill_details.html", transaction=transaction)

@app.route("/transaction_history")
def transaction_history():
    transactions = Transaction.query.order_by(Transaction.date.desc()).all()
    return render_template('transaction_history.html', transactions=transactions, active_filter="week")

@app.route("/categories")
def categories():
    return render_template("categories.html")

@app.route("/summary")
def summary():
    return render_template("summary.html")

class CommunityTip(db.Model):
    
    id = db.Column(db.Integer,primary_key=True)
    username = db.Column(db.String(100))
    message = db.Column(db.Text)

    created_at = db.Column(db.DateTime,default=datetime.utcnow)

@app.route("/community")
def community():
    if request.method == "POST":
        username = request.form.get("username")
        message = request.form.get("message")
        new_tip = CommunityTip(
            username=username,
            message=message
        )
        db.session.add(new_tip)
        db.session.commit()
    tips =  CommunityTip.query.order_by(
        CommunityTip.id.desc()
    ).all()
    return render_template("community.html", tips=tips)

@app.route("/spending")
def spending():
    return render_template("spending.html")

from flask import request, jsonify, render_template, redirect, url_for
from datetime import datetime

class Budget(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    monthly_income = db.Column(db.Float, nullable=False)

    food = db.Column(db.Float, default=0)
    transport = db.Column(db.Float, default=0)
    bills = db.Column(db.Float, default=0)
    shopping = db.Column(db.Float, default=0)
    health = db.Column(db.Float, default=0)
    savings = db.Column(db.Float, default=0)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# Create table
with app.app_context():
    db.create_all()

@app.route("/budget")
def budget():
    return render_template("budget.html")

# Generate Budget API
# ------------------------------
@app.route("/generate_budget", methods=["POST"])
def generate_budget():

    data = request.get_json()

    income = float(data["income"])

    budget_data = {
        "food": round(income * 0.25, 2),
        "transport": round(income * 0.10, 2),
        "bills": round(income * 0.15, 2),
        "shopping": round(income * 0.10, 2),
        "health": round(income * 0.10, 2),
        "savings": round(income * 0.20, 2)
    }

    return jsonify(budget_data)

# Save Budget

@app.route("/save_budget", methods=["POST"])
def save_budget():

    data = request.get_json()

    new_budget = Budget(
        monthly_income=data["income"],
        food=data["food"],
        transport=data["transport"],
        bills=data["bills"],
        shopping=data["shopping"],
        health=data["health"],
        savings=data["savings"]
    )

    db.session.add(new_budget)
    db.session.commit()

    return jsonify({
        "message": "Budget Saved Successfully"
    })


# ------------------------------
# View Latest Budget
# ------------------------------
@app.route("/latest_budget")
def latest_budget():

    latest = Budget.query.order_by(Budget.id.desc()).first()

    if not latest:
        return jsonify({"message": "No budget found"})

    return jsonify({
        "income": latest.monthly_income,
        "food": latest.food,
        "transport": latest.transport,
        "bills": latest.bills,
        "shopping": latest.shopping,
        "health": latest.health,
        "savings": latest.savings
    })

@app.route("/check_budget")
def check_budget():
    latest = Budget.query.order_by(Budget.id.desc()).first()

    if latest:
        return f"Income = {latest.monthly_income}"
    else:
        return "No budget saved"

@app.route("/prediction")
def prediction():

    from collections import defaultdict
    from sklearn.linear_model import LinearRegression
    import numpy as np

    select_month = request.args.get("month", "May")

    month_map = {
        "January":1, "February":2, "March":3, "April": 4, "May":5, "June":6, "July":7, "August":8, "September":9, "October":10, "November":11, "December":12
    }

    select_month_num = month_map.get(select_month, 5)

    transactions = Transaction.query.all()

    total_amount = 0
    total_bills = 0
    category_count = defaultdict(int)

    monthly_totals = defaultdict(float)

    for t in transactions:
        if t.date:
            if t.date and t.date.month < select_month_num:
                total_amount += t.amount
                total_bills += 1
                category_count[t.category] += 1

            key = (t.date.year, t.date.month)
            monthly_totals[key] += (t.amount or 0)

    if total_bills == 0:
        past_spending = 0
        category_behaviour = 0
        bills_count = 0
    else:
        past_spending = min(max(round((total_amount / 120000) * 100), 25), 85)
        category_behaviour = min(max(round((len(category_count) / 6) * 100), 20), 80)
        bills_count = min(max(round((total_bills * 30) * 100), 15), 75)

    # Prediction Value
    predicted_amount = 0

    sorted_data = sorted(monthly_totals.items())

    if len(sorted_data) >= 2:
        X = []
        y = []

        for i, ((year, month), total) in enumerate(sorted_data):
            X.append([i])
            y.append(total)

        model = LinearRegression()
        model.fit(X, y)

        next_index = [[len(X)]]

        predicted_amount = round(model.predict(next_index)[0], 2)

    return render_template("prediction.html", past_spending=past_spending, category_behaviour=category_behaviour, bills_count=bills_count, predicted_amount=predicted_amount)

@app.route("/alert")
def alert():
    return render_template("alert.html")

@app.route("/profile")
def profile():
    return render_template("profile.html")

@app.route("/setting")
def setting():
    return render_template("setting.html")

#
# Database Model
#
class Transaction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.DateTime, default=datetime.utcnow )
    amount = db.Column(db.Float)
    category = db.Column(db.String(100))
    description = db.Column(db.String(200))
    verified = db.Column(db.Boolean, default=False)

with app.app_context():
    db.create_all()

# image preprocessing

def preprocess_image(path):
 image = cv2.imread(path)
 gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
 gray = cv2.convertScaleAbs(gray, alpha=2, beta=50)
 blur = cv2.GaussianBlur(gray, (5,5), 0)
 thresh = cv2.threshold(gray, 150, 255, cv2.THRESH_BINARY)[1]
 return thresh

# clean the OCR text

def clean_text(text):
 text = text.replace(",", "")
 text = text.replace("LKR", "")
 text = text.replace("Rs", "")
 text = text.replace("=", "")

 return text

# OCR extraction

def extract_bill_data(text):
    lines = text.split("\n")
    amount = 0.0
    for line in lines:
        if "total" in line.lower():
            numbers = re.findall(r'\d+[.,]?\d*', line)
            if numbers: numbers = [float(n.replace(",", ".")) for n in numbers]
            
            amount = max(numbers)

    return amount 

def extract_bill_amount(text):
    text = text.lower()
    keywords = [
        "grand total",
        "total amount",
        "subtotal",
        "sub total",
        "total",
        "Sub Total",
        "Net Total",
        "SUBTOTAL",
        "Grand Total"
    ]

    lines = text.split('\n')

    found_amounts = []

    for line in lines:
        lower_line = line.lower()
        for keyword in keywords:
            if keyword in lower_line:
                amounts = re.findall(r'\d+[.,]?\d*', line)
                for amt in amounts:
                    try:
                        value = float(amt.replace(',', ''))
                        if 10 <= value <= 100000:
                            found_amounts.append(value)
                    except:
                        pass
        if found_amounts:
            return max(found_amounts)
        
        all_amounts = re.findall(r'\d+\.\d{2}', text)

        valid = []

        for amt in all_amounts:
            try:
                value = float(amt)

                if 10 <= value <= 100000:
                    valid.append(value)
            except:
                pass
        if valid:
            return max(valid)
        
        return 0.0
def extract_bill_date(text):
    import re
    from datetime import datetime
    
    # fallback patterns
    patterns = [
        r'\d{2}/\d{2}/\d{4}',
        r'\d{2}-\d{2}-\d{4}',
        r'\d{4}-\d{2}-\d{2}',
        r'\d{2}\.\d{2}\.\d{4}'
        r'\d{1,2} [A-Za-z]{3} \d{4}'
        ]
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            date_str = match.group()
            formats = ["%d/%m/%Y", "%d-%m-%Y", "%Y-%m-%d", "%d %b %Y", "%d.%m.%Y"]

            for fmt in formats:
                try: return datetime.strptime(date_str, fmt)
                except:
                    pass
    return datetime.utcnow()

def extract_text_from_image(path):
    custom_config = r'--oem 3 --psm 4'
    processed = preprocess_image(path)
    text = pytesseract.image_to_string(processed, config=custom_config)
    text = clean_text(text)

    return text

# Clean store name
def clean_store_name(name):
    name = name.replace("1", "l")
    name = name.replace("|", "l")
    name = name.replace("0", "o")
    return name.strip()
store_name = clean_store_name

def extract_store_name(text):
    
    lines = text.split("\n")
    for line in lines:
        line = line.strip()
        if len(line) > 5 and not any(char.isdigit() for char in line):
            if "payment" not in line.lower() and "transfer" not in line.lower():
                return line
            return "Unknown Store"
            
def detect_category(text):
            text = text.lower()

            categories = {
                "Food": ["restaurant", "cafe", "pizza", "kfc", "burger", "bakery"],
                "Transport": ["taxi", "bus", "uber", "fuel", "disel", "petrol"],
                "Health": ["pharmacy", "hospital", "medical", "clinic"],
                "Shopping": ["store", "shop", "market", "fashion", "mall", "clothes"],
                "Bills": ["electricity", "water", "dialog", "mobitel", "ceylon electricity"],
                "Health": ["pharmacy", "hospital"]
            }

            for category, keywords in categories.items():
                for word in keywords:
                    if word in text:
                        return category
                    
            return "Others"

@app.route("/dashboard")
def dashboard():
    from datetime import datetime

    now = datetime.now()
    start = datetime(now.year, now.month, 1)

    # Get this month transactions
    transactions = Transaction.query.filter(Transaction.date >= start).all()

    total_spent = sum(t.amount or 0 for t in transactions)

    # Get latest saved budget
    latest_budget = Budget.query.order_by(Budget.id.desc()).first()

    monthly_budget = 50000

    if latest_budget and latest_budget.monthly_income:
        monthly_budget = float(latest_budget.monthly_income)
        
    # Calculate usage %
    if monthly_budget > 0:
        usage_percent = round((total_spent / monthly_budget) * 100)
    else:
        usage_percent = 0

    # Limit max 100%
    if usage_percent > 100:
        usage_percent = 100

    return render_template(
        "dashboard.html",
        total_spent=total_spent,
        monthly_budget=monthly_budget,
        usage_percent=usage_percent
    )

# Upload Route

@app.route('/bill_upload', methods=["GET", "POST"])
def upload_bill():

    if request.method == "POST":
        file = request.files.get('bill_image')


        if file and file.filename != "":
            print("File name:", file.filename)

        UPLOAD_FOLDER = "static/uploads"

        os.makedirs(UPLOAD_FOLDER, exist_ok=True)

        Filepath = os.path.join(UPLOAD_FOLDER, file.filename)
        file.save(Filepath)

        text = extract_text_from_image(Filepath)
        print("OCR TEXT:\n", text)

        print("----- OCR TEXT START -----")
        print(text)
        print("----- OCR TEXT END -----")

        amount = extract_bill_amount(text)
        bill_date = extract_bill_date(text)
        store = extract_store_name(text)
        category = detect_category(text)

        New_transaction = Transaction(
            date=bill_date,
            amount=amount,
            category=category,
            description=store,
            verified=False
        )

        db.session.add(New_transaction)
        db.session.commit()

        print("Saved to DB")

        return redirect(f"/bill_details/{New_transaction.id}")
    print("file NOT uploaded")
    return render_template("bill_upload.html")

@app.route('/verify/<int:id>', methods=["POST"])
def verify_transaction(id):
    transaction = Transaction.query.get_or_404(id)

    transaction.amount = float(request.form.get("amount"))
    transaction.category = request.form.get("category")
    transaction.description = request.form.get("description")

    transaction.verified = True

    db.session.commit()

    return redirect(f"/bill_details/{id}")

# Transaction History

from flask import jsonify

@app.route('/transactions/<filter_type>')
def get_transactions(filter_type):
    now = datetime.now()

    if filter_type == "today":
        start = datetime(now.year, now.month, now.day)
    elif filter_type == "week":
        start = now - timedelta(days=7)
    elif filter_type == "month":
        start = datetime(now.year, now.month, 1)
    else:
        start = datetime(2000, 1, 1)

    transactions = Transaction.query.filter(Transaction.date >= start).all()

    return render_template('transaction_history.html', transactions=transactions, active_filter=filter_type)

@app.route('/update_transaction/<int:id>', methods=['POST'])
def update_transaction(id):
    transaction = Transaction.query.get_or_404(id)

    transaction.description = request.form['storeName']
    transaction.amount = float(request.form['totalAmount'])
    transaction.category = request.form['category']

    # Fix date
    Date_str = request.form['date']
    transaction.date = datetime.strptime(Date_str, "%Y-%m-%d")

    db.session.commit()

    return redirect("/transaction_history")


# Monthly Summary

@app.route('/monthly-summary')
def monthly_summary():
    from sqlalchemy import func
    now = datetime.now()
    start = datetime(now.year, now.month, 1)

    transactions = Transaction.query.filter(Transaction.date >= start).all()
    
    category_totals = {}

    for t in transactions:
       category_totals[t.category] = category_totals.get(t.category, 0) + (t.amount or 0)
    return jsonify(category_totals)

# Spending

@app.route('/api/spending')
def spending_trend():
    from datetime import datetime
    from collections import defaultdict

    today = datetime.today()

    # Last 3 months
    months = []
    for i in range(3):
        month = (today.month - i) % 12 or 12
        year = today.year if today.month - i > 0 else today.year - 1
        months.append((month, year))

    months.reverse()  # correct order

    data = {f"{m}-{y}": 0 for (m, y) in months}

    transactions = Transaction.query.all()

    for t in transactions:
        if t.date:
            key = f"{t.date.month}-{t.date.year}"
            if key in data:
                data[key] += (t.amount or 0)

    return jsonify(data)

@app.route('/api/category_spending')
def category_spending():
    transactions = Transaction.query.all()

    category_data = {}

    for t in transactions:
        category_data.setdefault(t.category, 0)
        category_data[t.category] += (t.amount or 0)

    return jsonify(category_data)

# Prediction (Linear Regression)

@app.route('/api/predict')
def predict():
    from collections import defaultdict
    from flask import request

    selected_month = request.args.get("month")

    transactions = Transaction.query.all()

    monthly_totals = defaultdict(float)

    for t in transactions:
        if t.date:
            key = (t.date.year, t.date.month)
            monthly_totals[key] += (t.amount or 0)

    sorted_data = sorted(monthly_totals.items())

    if len(sorted_data) < 2:
        return jsonify({"predicted_next_month_expense": 0})

    X = []
    y = []

    for i, ((year, month), total) in enumerate(sorted_data):
        X.append([i])
        y.append(total)

    model = LinearRegression()
    model.fit(X, y)

    # Use selected month index instead of next index

    month_map = {
      "January": 1, "February": 2, "March": 3, "April": 4, "May": 5, "June": 6, "July": 7, "August": 8, "September": 9, "October": 10, "November": 11, "December": 12  
    }

    if selected_month in month_map:
        selected_index = month_map[selected_month]
    else:
        selected_index = len(X)

    prediction = model.predict([[selected_index]])[0]

    return jsonify({
        "predicted_next_month_expense": round(prediction, 2)
    })

# Alerts

@app.route('/api/alerts')
def get_alerts():
    from collections import defaultdict

    now = datetime.now()
    start = datetime(now.year, now.month, 1)

    transactions = Transaction.query.filter(Transaction.date >= start).all()

    category_totals = defaultdict(float)
    total = 0

    for t in transactions:
        category_totals[t.category] += (t.amount or 0)
        total += (t.amount or 0)

    alerts = []
    recommendations = []

    budget_limits = {
        "Food": 0.30,
        "Transport": 0.15,
        "Shopping": 0.20,
        "Bills": 0.25,
        "Health": 0.10,
        "Others": 0.10
    }

    for category, percent in budget_limits.items():
        spent = category_totals.get(category, 0)
        limit = total * percent

        if spent > limit:
            alerts.append(f"{category} spending is too high (Rs.{int(spent)})")

            if category == "Food":
                recommendations.append("Reduce eating out and cook at home")
            elif category == "Transport":
                recommendations.append("Use public transport or carpool")
            elif category == "Shopping":
                recommendations.append("Avoid unnecessary purchases")
            elif category == "Bills":
                recommendations.append("Reduce electricity and mobile usage")
            elif category == "Health":
                recommendations.append("Maintain healthy habits")
            else:
                recommendations.append("Track miscellaneous expenses carefully")

    # Highest category
    if category_totals:
        top_category = max(category_totals, key=category_totals.get)
    else:
        top_category = "N/A"

    # Simple trend (compare last month)
    last_month_start = datetime(now.year, now.month-1, 1) if now.month > 1 else datetime(now.year-1, 12, 1)
    last_month_transactions = Transaction.query.filter(
        Transaction.date >= last_month_start,
        Transaction.date < start
    ).all()

    last_total = sum(t.amount for t in last_month_transactions)

    trend = 0
    if last_total > 0:
        trend = ((total - last_total) / last_total) * 100

    return jsonify({
        "alerts": alerts,
        "recommendations": recommendations,
        "top_category": top_category,
        "total": total,
        "trend": round(trend, 2)
    })

    
#

print("App is starting...")
if __name__ == "__main__":
    print("Starting Flask server...")
    app.run(host="127.0.0.1", port=5000, debug=True)

