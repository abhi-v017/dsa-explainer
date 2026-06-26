const { getFirestore } = require("../config/firebase");
const DSA_PROBLEMS = require("../config/seedData");

// Seed the database with initial problems
const seedProblems = async (req, res) => {
  try {
    const db = getFirestore();
    const batch = db.batch();
    DSA_PROBLEMS.forEach((problem) => {
      const ref = db.collection("problems").doc(problem.id);
      batch.set(ref, { ...problem, createdAt: new Date().toISOString() });
    });
    await batch.commit();
    res.json({ message: `Seeded ${DSA_PROBLEMS.length} problems successfully` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all problems (with optional filter)
const getAllProblems = async (req, res) => {
  try {
    const db = getFirestore();
    const { category, difficulty, search } = req.query;
    let query = db.collection("problems");

    if (category && category !== "All") query = query.where("category", "==", category);
    if (difficulty && difficulty !== "All") query = query.where("difficulty", "==", difficulty);

    const snapshot = await query.get();
    let problems = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    // Client-side text search (Firestore doesn't support full-text)
    if (search) {
      const s = search.toLowerCase();
      problems = problems.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.tags?.some((t) => t.includes(s)) ||
          p.category.toLowerCase().includes(s)
      );
    }

    res.json({ problems, total: problems.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single problem by ID
const getProblemById = async (req, res) => {
  try {
    const db = getFirestore();
    const doc = await db.collection("problems").doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ error: "Problem not found" });
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get categories and stats
const getStats = async (req, res) => {
  try {
    const db = getFirestore();
    const snapshot = await db.collection("problems").get();
    const problems = snapshot.docs.map((d) => d.data());

    const categories = [...new Set(problems.map((p) => p.category))];
    const difficulties = { Easy: 0, Medium: 0, Hard: 0 };
    problems.forEach((p) => { if (difficulties[p.difficulty] !== undefined) difficulties[p.difficulty]++; });

    res.json({ total: problems.length, categories, difficulties });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Save user progress
const saveProgress = async (req, res) => {
  try {
    const db = getFirestore();
    const { userId, problemId, status, notes } = req.body;
    if (!userId || !problemId) return res.status(400).json({ error: "userId and problemId required" });

    const ref = db.collection("progress").doc(`${userId}_${problemId}`);
    await ref.set({ userId, problemId, status, notes, updatedAt: new Date().toISOString() }, { merge: true });
    res.json({ message: "Progress saved" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user progress
const getUserProgress = async (req, res) => {
  try {
    const db = getFirestore();
    const { userId } = req.params;
    const snapshot = await db.collection("progress").where("userId", "==", userId).get();
    const progress = snapshot.docs.map((d) => d.data());
    res.json({ progress });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Save bookmark
const toggleBookmark = async (req, res) => {
  try {
    const db = getFirestore();
    const { userId, problemId } = req.body;
    const ref = db.collection("bookmarks").doc(`${userId}_${problemId}`);
    const doc = await ref.get();
    if (doc.exists) {
      await ref.delete();
      res.json({ bookmarked: false });
    } else {
      await ref.set({ userId, problemId, createdAt: new Date().toISOString() });
      res.json({ bookmarked: true });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUserBookmarks = async (req, res) => {
  try {
    const db = getFirestore();
    const { userId } = req.params;
    const snapshot = await db.collection("bookmarks").where("userId", "==", userId).get();
    const bookmarks = snapshot.docs.map((d) => d.data().problemId);
    res.json({ bookmarks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { seedProblems, getAllProblems, getProblemById, getStats, saveProgress, getUserProgress, toggleBookmark, getUserBookmarks };
