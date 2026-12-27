# Live Admin Panel Setup Guide (5 Minutes — Free)

Aapka **Admin Panel** (`admin.html`) ready hai! Isko live karne ke liye bas 1 baar **free Firebase project** connect karna hai. Uske baad aap phone ya laptop se seedha nayi recipes add/edit/delete kar paoge — bina coding aur bina `git push` ke!

---

## Step 1: Free Firebase Project Banao
1. Open karo: https://console.firebase.google.com/
2. **Create a project** (ya **Add project**) par click karo.
3. Naam daalo: `currys-n-chutney` → Continue → Google Analytics off kar do → **Create project**.

## Step 2: Web App Register Karo & Config Copy Karo
1. Project dashboard par **`</>` (Web)** icon par click karo.
2. App nickname daalo: `currys-web` → **Register app**.
3. Jo `firebaseConfig` dikhega, usme se ye values copy karo:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`
4. Apni repo ki **`firebase-config.js`** file mein paste kar do aur save/push kar do.

## Step 3: Firestore Database On Karo
1. Left menu mein **Build → Firestore Database** → **Create database**.
2. Location choose karo (e.g. `asia-south1 (Mumbai)`) → **Start in production mode** → **Create**.
3. **Rules** tab mein jaao aur ye rules paste karke **Publish** karo:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /recipes/{recipeId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == "chef.aliakhtar@gmail.com";
    }
    match /chefs/{uid} {
      allow read: if true;
      allow write: if request.auth != null && (request.auth.uid == uid || request.auth.token.email == "chef.aliakhtar@gmail.com");
    }
    match /recipe_submissions/{subId} {
      allow create: if request.auth != null && request.resource.data.chefUid == request.auth.uid;
      allow read: if request.auth != null && (resource.data.chefUid == request.auth.uid || request.auth.token.email == "chef.aliakhtar@gmail.com");
      allow update, delete: if request.auth != null && request.auth.token.email == "chef.aliakhtar@gmail.com";
    }
  }
}
```
*(Admin email `chef.aliakhtar@gmail.com` set hai — isse koi bhi chef sign up karke recipe submit kar sakta hai, par publish/approve sirf aap kar paoge!)*

## Step 4: Admin Login Account Banao
1. Left menu mein **Build → Authentication** → **Get started**.
2. **Sign-in method** → **Email/Password** → **Enable** → **Save**.
3. **Users** tab → **Add user** → apna email aur strong password daalo → **Add user**.

## Step 5: Login & Publish!
1. Apni live Vercel website par jaao: **`https://YOUR-SITE.vercel.app/admin.html`**
2. Apne Firebase email & password se login karo.
3. Pehli baar **"Import Starter Recipes (2)"** button dabao taaki **Peshawri Chicken** aur **Hara Murg** database mein aa jayein.
4. Ab jab bhi nayi recipe add karni ho → form bharo → **Publish Recipe** dabao → **turant live website par dikh jayegi!**
