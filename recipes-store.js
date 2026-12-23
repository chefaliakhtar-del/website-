// Shared Recipe Loader — Reads from Firebase Firestore when configured,
// and falls back seamlessly to local recipes.js so the site never breaks.

window.loadAllRecipes = async function () {
  const fallback = Array.isArray(window.RECIPES) ? window.RECIPES : [];

  if (!window.isFirebaseConfigured || !window.isFirebaseConfigured()) {
    return fallback;
  }

  try {
    const [{ initializeApp, getApps }, { getFirestore, collection, getDocs, query, orderBy }] =
      await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
      ]);

    const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_CONFIG);
    const db = getFirestore(app);
    const q = query(collection(db, "recipes"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return fallback;
    }

    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return { ...data, id: data.id || docSnap.id };
    });
  } catch (err) {
    console.warn("Could not load recipes from Firebase, using local recipes.js:", err);
    return fallback;
  }
};
