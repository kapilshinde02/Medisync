const express = require("express");
const path = require("path");
const app = express();

// ------------ MIDDLEWARE ------------
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve public folder (CSS, JS, Images)
app.use(express.static(path.join(__dirname, "..", "public")));

// Set EJS View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));


// ------------ ROUTES ------------

// Default → Redirect to Login
app.get("/", (req, res) => {
  res.redirect("/login");
});

// AUTH PAGES
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register"));

// USER DASHBOARD
// app.get("/dashboard", (req, res) => res.render("dashboard"));
app.get("/dashboard", (req, res) => {
  res.render("dashboard", { isLoggedIn: req.session?.isLoggedIn });
});


// APPOINTMENT BOOKING PAGE  ✅ (Your new page)
app.get("/appointment-booking", (req, res) => 
  res.render("appointment-booking")     // appointment.ejs
);

// MEDICAL RECORDS PAGE
app.get("/medical-records", (req, res) => res.render("medicalRecords"));

// CHAT PAGE
app.get("/chat", (req, res) => res.render("chat"));

// CONTACT PAGE
app.get("/contact", (req, res) => res.render("contact"));

// FEEDBACK PAGE
// app.get("/feedback", (req, res) => res.render("feedback"));

// ABOUT PAGE
app.get("/about", (req, res) => res.render("about"));

// NOTIFICATIONS PAGE
app.get("/notifications", (req, res) => {
  // example data if DB not connected yet
  const dummy = [
    { id: 1, title: "Test 1", message: "Hello", created_at: new Date() },
    { id: 2, title: "Test 2", message: "Hi again", created_at: new Date() },
  ];

  res.render("notifications", { notifications: dummy });
});


// DELETE notification
app.delete("/notifications/delete/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM notifications WHERE id = ?", [id], (err) => {
    if (err) return res.json({ success: false });

    res.json({ success: true });
  });
});


app.get("/feedback", (req, res) => {
  const patientName = "Test Patient"; // temporary value
  res.render("feedback", { patientName });
});









// ------------ OPTIONAL: BACKEND SAVE ROUTE (POST) ------------
// app.post("/book-appointment", (req, res) => {
//   // Later you can add database saving here
//   console.log(req.body);
//   res.json({ message: "Appointment received!" });
// });


// ------------ SERVER START ------------
app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
