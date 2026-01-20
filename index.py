# Copyright 2024 <Laeticia Chalah CHAI10319908>
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

from flask import Flask, render_template, g, request, abort, redirect, url_for
from flask import session

from database import Database

app = Flask(__name__, static_url_path="", static_folder="static")
app.secret_key = b'_5#y2L"F4Q8z\n\xec]/'


@app.route('/animal/<int:animal_id>')
def details_animal(animal_id):
    # Logique pour récupérer les détails de l'animal avec l'ID donné
    db = get_db()
    animal = db.get_animal(animal_id)
    if animal is None:
        # Gérer le cas où l'animal avec l'ID donné n'est pas trouvé
        return render_template('no_results.html')
    else:
        return render_template('details_animal.html', animal=animal)


def get_db():
    db = getattr(g, '_database', None)
    if db is None:
        g._database = Database()
    return g._database


@app.teardown_appcontext
def close_connection(exception):
    db = getattr(g, '_database', None)
    if db is not None:
        db.disconnect()


@app.errorhandler(404)
def page_not_found(error):
    return render_template('no_results.html'), 404


@app.route('/')
def form():
    db = get_db()
    # Récupérer 5 animaux aléatoires depuis la base de données
    animaux_random = db.get_animaux()
    # Stocker les animaux aléatoires dans la session Flask
    session['random_animaux'] = animaux_random
    return render_template('index.html', animaux=animaux_random)


@app.route('/search', methods=['GET', 'POST'])
def search():
    if request.method == 'POST':
        keyword = request.form['keyword']  # Récupérez le mot-clé de la requête POST
        # Récupérer les animaux aléatoires à partir de la session Flask
        random_animaux = session.get('random_animaux', [])
        # Filtrer les animaux aléatoires en fonction du mot-clé
        search_results = [animal for animal in random_animaux if keyword.lower() in animal["nom"].lower() or
                          keyword.lower() in animal["espece"].lower() or
                          keyword.lower() in animal["race"].lower() or
                          keyword.lower() in animal["description"].lower() or
                          keyword.lower() in animal["courriel"].lower() or
                          keyword.lower() in animal["adresse"].lower() or
                          keyword.lower() in animal["ville"].lower() or
                          keyword.lower() in animal["cp"].lower()]
        if not search_results:
            return render_template('no_results.html')
        else:
            return render_template('search_results.html', results=search_results)
    else:
        return render_template('search_form.html')


@app.route('/submit_form', methods=['GET', 'POST'])
def submit_form():
    db = get_db()
    if request.method == 'POST':
        nom = request.form['nom']
        espece = request.form['espece']
        race = request.form['race']
        age = request.form['age']
        description = request.form['description']
        courriel = request.form['email']
        adresse = request.form['adresse']
        ville = request.form['ville']
        cp = request.form['cp']

        # Ajouter l'animal à la base de données
        animal_id = db.add_animal(nom, espece, race, age, description, courriel, adresse, ville, cp)
        return redirect(url_for('details_animal', animal_id=animal_id))


if __name__ == "__main__":
    app.run(debug=True)
