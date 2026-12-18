import React, { useState, useEffect } from "react";

class App extends React.Component {
  render() {
    return (
      <div>
        <h1>Rappels React JS vers React Native Mobile</h1>

        <Login />
        <User />
        <FormationList />
        <Compteur />
        <Password />
        <ChangeColor />
        <ProductList />
        <LoginAdmin />
        <LoginStatut />
        <Posts />

        <h2>Exemple Text</h2>
        <p>Bienvenue dans React JS !</p>
      </div>
    );
  }
}

// 1. Login
function Login() {
  return (
    <div>
      <input type="search" placeholder="Saisir votre recherche" />
    </div>
  );
}

// 2. User
function User() {
  const nom = "PIRRAKU";
  const age = 25;
  const formation = "React Native pour les Master 2";
  const status = "Étudiant chez Dawan";

  return (
    <div>
      <h2>{nom}</h2>
      <p>Âge : {age} ans</p>
      <p>Formation : {formation}</p>
      <p>Statut : {status}</p>
    </div>
  );
}

// 3. FormationList
function FormationList() {
  const formations = ["ReactJs", "Angular", "SpringBoot", "Vanilla JS"];

  return (
    <>
      <h2>Liste des formations</h2>
      <ul>
        {formations.map((formation, index) => (
          <li key={index}>{formation}</li>
        ))}
      </ul>
    </>
  );
}

// 4. Compteur avec useState
function Compteur() {
  const [compteur, setCompteur] = useState(0);

  const increment = () => {
    setCompteur((prev) => prev + 1);
  };

  const reset = () => {
    setCompteur(0);
  };

  return (
    <div>
      <h2>Compteur</h2>
      <p>Compteur : {compteur}</p>

      <button onClick={increment}>Incrémenter</button>
      <button onClick={reset}>Réinitialiser</button>
    </div>
  );
}

// 5. Password
function Password() {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <h2>Gestion du mot de passe</h2>

      <input
        type={visible ? "text" : "password"}
        placeholder="Votre mot de passe"
        style={{
          color: "red",
          backgroundColor: "yellow",
        }}
      />

      <button onClick={() => setVisible(!visible)}>
        {visible ? "Masquer" : "Afficher"}
      </button>
    </div>
  );
}

// 6. ChangeColor
function ChangeColor() {
  const [couleur, setCouleur] = useState("red");

  const changerCouleur = () => {
    setCouleur(couleur === "red" ? "blue" : "red");
  };

  return (
    <div>
      <h2>Changer la couleur</h2>

      <div
        style={{
          width: "200px",
          height: "100px",
          backgroundColor: couleur,
          marginBottom: "10px",
        }}
      />

      <button onClick={changerCouleur}>Changer la couleur</button>
    </div>
  );
}

// 7. Product : composant enfant avec Props
function Product({ nom, prix, marque }) {
  return (
    <div className="product">
      <h2>{nom}</h2>
      <p>Prix : {prix} €</p>
      <p>Marque : {marque}</p>
    </div>
  );
}

// 8. ProductList : composant parent
function ProductList() {
  return (
    <div>
      <h1>Liste des produits</h1>

      <Product nom="USB" prix={9} marque="Dell" />

      <Product nom="Clavier" prix={30} marque="Razer" />

      <Product nom="Camera" prix={30} marque="Logitech" />
    </div>
  );
}

function LoginAdmin() {
  return (
    <>
      <h3>Veuillez se connecter </h3>
      <form>
        <input type="text" placeholder="saisir votre email" />
        <input type="password" placeholder="saisir votre pass" />
      </form>
    </>
  );
}

function LoginStatut() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? (
        <h3>Bienvenue dans votre espace !</h3>
      ) : (
        <h3>Veuillez vous connecter</h3>
      )}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Déconnexion" : "Connexion"}
      </button>
    </div>
  );
}

{
  /*
  Appel api fetch
*/
}

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    let ignore = false;
    const ctr = new AbortController();
    const loadPosts = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: ctr.signal },
        );
        if (!response.ok) {
          throw new Error("Erreur lors de la récupération des posts");
        }
        setPosts(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setErreur(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadPosts();
    return () => {
      ctr.abort();
    };
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (erreur) return <p>Erreur : {erreur}</p>;

  return (
    <div>
      <h2>Liste des posts</h2>
      <ul>
        {posts.map((post, index) => (
          <li key={index}>
            {" "}
            {post.title} -<span>{post.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
