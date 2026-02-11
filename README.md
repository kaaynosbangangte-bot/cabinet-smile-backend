# 🔥 Backend Firebase

Ce dossier contient la configuration Firebase partagée entre le site principal et le dashboard admin.

## 📁 Contenu

- `firebase-config.js` - Configuration Firebase centralisée
- `firestore.rules` - Règles de sécurité Firestore
- `.env.example` - Template des variables d'environnement

## 🔐 Configuration

### 1. Créer le projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Créez un nouveau projet : `cabinet-dentaire-smile`
3. Activez **Authentication** (Email/Password)
4. Activez **Firestore Database**

### 2. Obtenir les clés

1. Dans Firebase Console, allez dans **Paramètres du projet**
2. Faites défiler jusqu'à **Vos applications**
3. Cliquez sur l'icône Web `</>`
4. Copiez les valeurs de configuration

### 3. Configurer les variables d'environnement

Créez un fichier `.env` dans **site-principal** et **admin-dashboard** avec :

```env
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre_projet_id
VITE_FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

### 4. Configurer les règles Firestore

1. Dans Firebase Console, allez dans **Firestore Database > Règles**
2. Copiez le contenu de `firestore.rules`
3. Collez-le dans l'éditeur
4. Cliquez sur **Publier**

### 5. Créer le compte secrétaire

1. Dans Firebase Console, allez dans **Authentication > Users**
2. Cliquez sur **Ajouter un utilisateur**
3. Email : `secretaire@smile-cabinet.com`
4. Mot de passe : (choisissez un mot de passe sécurisé)

## 📊 Structure de la base de données

### Collection : `appointments`

```javascript
{
  name: string,           // Nom du patient
  email: string,          // Email du patient
  phone: string,          // Téléphone du patient
  date: string,           // Date du RDV (YYYY-MM-DD)
  time: string,           // Heure du RDV (HH:MM)
  service: string,        // Type de service
  message: string,        // Notes additionnelles
  status: string,         // pending | confirmed | rejected
  source: string,         // website | manual
  createdAt: timestamp,   // Date de création
  updatedAt: timestamp    // Date de modification
}
```

## 🔒 Règles de sécurité

- ✅ Le site public peut **créer** des rendez-vous
- ✅ Seuls les utilisateurs authentifiés peuvent **lire/modifier/supprimer**
- ✅ Protection contre les accès non autorisés

## 🌐 Utilisation

### Dans site-principal

```javascript
import { db } from '../../backend/firebase-config'
import { collection, addDoc } from 'firebase/firestore'

// Créer un rendez-vous
await addDoc(collection(db, 'appointments'), {
  name: 'Jean Dupont',
  email: 'jean@example.com',
  // ...
})
```

### Dans admin-dashboard

```javascript
import { auth, db } from '../../backend/firebase-config'
import { signInWithEmailAndPassword } from 'firebase/auth'

// Se connecter
await signInWithEmailAndPassword(auth, email, password)

// Lire les rendez-vous
const q = query(collection(db, 'appointments'))
const snapshot = await getDocs(q)
```

## 📝 Notes

- Les deux projets utilisent la **même configuration Firebase**
- Les variables d'environnement doivent être identiques dans les deux projets
- Ne jamais commit le fichier `.env`
