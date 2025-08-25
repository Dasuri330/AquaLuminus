const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken"); // Add this import

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "aqualuminus_db"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to database!");
});

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'AquaLuminus25@gmail.com',
    pass: 'oycr rvtj tgjm nfhb'
  }
});

// Generate activation token
const generateActivationToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// Send activation email
const sendActivationEmail = async (email, firstName, token) => {
  // ✅ CORRECT: Activation link points to backend (port 5000)
  const activationUrl = `http://localhost:5000/activate?token=${token}&email=${email}`;

  const mailOptions = {
    from: 'AquaLuminus25@gmail.com',
    to: email,
    subject: 'Activate Your AquaLuminus Account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1E40AF;">Welcome to AquaLuminus, ${firstName}!</h2>
        <p>Thank you for signing up. To complete your registration, please click the button below to activate your account:</p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${activationUrl}" 
             style="background-color: #1E40AF; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
            Activate My Account
          </a>
        </div>
        
        <p>Or copy and paste this link in your browser:</p>
        <p style="word-break: break-all; color: #666;">${activationUrl}</p>
        
        <p style="color: #666; font-size: 14px;">
          This link will expire in 24 hours. If you didn't create an account, please ignore this email.
        </p>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
        <p style="color: #999; font-size: 12px;">AquaLuminus Team</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: error.message };
  }
};

// POST - Sign up with email verification
app.post("/sign_up", async (req, res) => {
  console.log("=== SIGNUP REQUEST ===");
  console.log("req.body:", req.body);

  const { First_Name, Middle_Name, Last_Name, Email, Password, Confirm_Password } = req.body;

  // Validation
  const missingFields = [];
  if (!First_Name || First_Name.trim() === '') missingFields.push('First_Name');
  if (!Last_Name || Last_Name.trim() === '') missingFields.push('Last_Name');
  if (!Email || Email.trim() === '') missingFields.push('Email');
  if (!Password || Password.trim() === '') missingFields.push('Password');
  if (!Confirm_Password || Confirm_Password.trim() === '') missingFields.push('Confirm_Password');

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: "Required fields are missing",
      missingFields: missingFields
    });
  }

  if (Password !== Confirm_Password) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  try {
    // Check if email already exists
    const checkEmailSql = "SELECT Email FROM sign_up WHERE Email = ?";
    db.query(checkEmailSql, [Email], async (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ message: "Database error occurred" });
      }

      if (results.length > 0) {
        return res.status(400).json({ message: "Email already registered" });
      }

      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(Password, saltRounds);

      // Generate activation token
      const activationToken = generateActivationToken();
      const tokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

      // Insert user with inactive status
      const sql = `INSERT INTO sign_up 
        (First_Name, Middle_Name, Last_Name, Email, Password, activation_token, token_expiry, is_active) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

      db.query(sql, [
        First_Name,
        Middle_Name,
        Last_Name,
        Email,
        hashedPassword,
        activationToken,
        tokenExpiry,
        false
      ], async (err, result) => {
        if (err) {
          console.error("Database insertion error:", err);
          return res.status(500).json({ message: "Failed to create account" });
        }

        // Send activation email
        const emailResult = await sendActivationEmail(Email, First_Name, activationToken);

        if (emailResult.success) {
          res.json({
            message: "Account created! Activation link sent to your email.",
            userId: result.insertId
          });
        } else {
          // Account created but email failed
          res.status(500).json({
            message: "Account created but failed to send activation email. Please contact support."
          });
        }
      });
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error occurred" });
  }
});

// POST - Login endpoint (NEW)
app.post("/api/auth/login", async (req, res) => {
  console.log("=== LOGIN REQUEST ===");
  console.log("req.body:", req.body);

  const { email, password } = req.body;

  // Input validation
  if (!email || !password) {
    return res.status(400).json({
      message: 'Email and password are required'
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: 'Please enter a valid email address'
    });
  }

  try {
    // Query the sign_up table
    const sql = "SELECT * FROM sign_up WHERE Email = ?";

    db.query(sql, [email.toLowerCase()], async (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({
          message: 'Database error occurred'
        });
      }

      if (results.length === 0) {
        return res.status(401).json({
          message: 'Invalid email or password'
        });
      }

      const user = results[0];

      // Check if account is activated
      if (!user.is_active) {
        return res.status(401).json({
          message: 'Please activate your account first. Check your email for the activation link.'
        });
      }

      try {
        // Compare password with hashed password
        const isPasswordValid = await bcrypt.compare(password, user.Password);

        if (!isPasswordValid) {
          return res.status(401).json({
            message: 'Invalid email or password'
          });
        }

        // Generate JWT token
        const token = jwt.sign(
          {
            userId: user.id,
            email: user.Email,
            firstName: user.First_Name
          },
          process.env.JWT_SECRET || 'aqualuminus-secret-key-2024',
          { expiresIn: '24h' }
        );

        // Prepare user data (remove sensitive info)
        const userData = {
          id: user.id,
          firstName: user.First_Name,
          middleName: user.Middle_Name,
          lastName: user.Last_Name,
          email: user.Email,
          isActive: user.is_active
        };

        console.log("Login successful for:", user.Email);

        // Send success response
        res.status(200).json({
          message: 'Login successful',
          user: userData,
          token: token
        });

      } catch (bcryptError) {
        console.error("Password comparison error:", bcryptError);
        return res.status(500).json({
          message: 'Authentication error occurred'
        });
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      message: 'Internal server error'
    });
  }
});

// GET - Activate account
app.get("/activate", (req, res) => {
  const { token, email } = req.query;

  if (!token || !email) {
    return res.status(400).send(`
      <h2>Invalid Activation Link</h2>
      <p>The activation link is missing required parameters.</p>
    `);
  }

  // Find user with matching token and email
  const sql = `SELECT * FROM sign_up 
               WHERE Email = ? AND activation_token = ? AND token_expiry > NOW()`;

  db.query(sql, [email, token], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send(`
        <h2>Database Error</h2>
        <p>Something went wrong. Please try again later.</p>
      `);
    }

    if (results.length === 0) {
      return res.status(400).send(`
        <h2>Invalid or Expired Link</h2>
        <p>The activation link is invalid or has expired. Please request a new one.</p>
      `);
    }

    // Activate the account
    const updateSql = `UPDATE sign_up 
                       SET is_active = true, activation_token = NULL, token_expiry = NULL 
                       WHERE Email = ?`;

    db.query(updateSql, [email], (err, result) => {
      if (err) {
        console.error("Activation error:", err);
        return res.status(500).send(`
          <h2>Activation Failed</h2>
          <p>Something went wrong during activation. Please try again.</p>
        `);
      }

      // ✅ FIXED: Redirect to frontend login page (port 5173)
      res.send(`
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; text-align: center; padding: 20px;">
          <h2 style="color: #10B981;">✅ Account Activated Successfully!</h2>
          <p>Your AquaLuminus account has been activated. You can now login.</p>
          <div style="margin: 30px 0;">
            <a href="http://localhost:5173/login" 
               style="background-color: #1E40AF; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
              Go to Login
            </a>
          </div>
        </div>
        <script>
          setTimeout(() => {
            window.location.href = 'http://localhost:5173/login';
          }, 5173);
        </script>
      `);
    });
  })
});

// Test route
app.get("/", (req, res) => {
  res.send("AquaLuminus Server is working ✅");
});

// Add this middleware function for JWT verification (add this near the top after your imports)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'aqualuminus-secret-key-2024', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Add this new endpoint after your login endpoint
app.get("/api/user/profile", authenticateToken, (req, res) => {
  console.log("=== USER PROFILE REQUEST ===");
  console.log("User from token:", req.user);

  const userId = req.user.userId;

  // Query the sign_up table for user details
  const sql = "SELECT First_Name, Last_Name, Middle_Name, Email FROM sign_up WHERE id = ?";

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Database error occurred" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = results[0];

    res.json({
      first_name: user.First_Name,
      last_name: user.Last_Name,
      middle_name: user.Middle_Name,
      email: user.Email
    });
  });
});
// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});