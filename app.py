from flask import Flask, render_template, request, redirect, url_for, flash
from db import get_connection

app = Flask(__name__)
app.secret_key = "something"


@app.route('/')
def home():
    con = get_connection()
    cur = con.cursor(dictionary=True)
    cur.execute("SELECT * FROM gallery")
    imgs = cur.fetchall()
    cur.close()
    con.close()
    return render_template('home.html', imgs=imgs)


@app.route('/gallery')
def gallery():
    con = get_connection()
    cur = con.cursor(dictionary=True)
    cur.execute("SELECT * FROM gallery")
    photo = cur.fetchall()
    cur.close()
    con.close()
    return render_template('gallery.html', photo=photo)


@app.route('/news')
def news():
   con = get_connection()
   cur = con.cursor(dictionary=True)

   cur.execute("""
        SELECT 
            id,
            title,
            description,
            media_url,
            created_at,
            category
        FROM gallery
        ORDER BY id DESC
    """)
   posts = cur.fetchall()
   cur.close()
   con.close()

   return render_template("news.html", posts=posts)


@app.route('/blog')
def blog():
    con = get_connection()
    cur = con.cursor(dictionary=True)

    cur.execute("""
        SELECT 
            id,
            title,
            description,
            media_url,
            created_at,
            category
        FROM gallery
        ORDER BY id DESC
    """)
    posts = cur.fetchall()

    cur.close()
    con.close()

    return render_template("blog.html", posts=posts)


@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        msg = request.form.get('message')

        con = get_connection()
        cur = con.cursor()
        cur.execute(
            "INSERT INTO contact(name,email,msg) VALUES(%s,%s,%s)",
            (name, email, msg)
        )
        con.commit()
        cur.close()
        con.close()

        flash("Message sent successfully!", "success")
        return redirect(url_for('contact'))

    return render_template('contact.html')


if __name__ == '__main__':
    app.run(debug=True)
