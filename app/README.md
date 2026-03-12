# ElderCare Connect

An exact replica website based on the provided reference images, featuring fully functional buttons and OTP verification for login/signup.

## 🌐 Live Website
**https://ajliddvcn2c6q.ok.kimi.link**

---

## ✅ Features Implemented

### 🏠 **Home Page (Contact)**
- Exact replica of Image 1
- Hero section with "Get in Touch with ElderCare Connect" headline
- 4 contact cards (Call Support, Email Us, Visit Office, Office Hours) - **ALL CLICKABLE**
- Contact form with Name, Phone, Message fields
- Form validation and submission with toast notifications
- "Contact Support" CTA button

### 🛠️ **Services Page**
- Exact replica of Image 4
- "Our Services" header with "Caring Assistance Tailored for Seniors" subtitle
- 6 service cards with images:
  - Emergency SOS
  - Medicine Delivery
  - Daily Assistance
  - Doctor Consultation
  - Live Location Tracking
  - Health Tips & Alerts
- **ALL "Learn More" buttons are functional**

### 🤝 **Volunteers Page**
- Exact replica of Image 5
- "Join Our Volunteer Network" hero section
- "How It Works" with 3 steps (Sign Up, Receive Alerts, Assist Seniors)
- Interactive volunteer map with pulsing markers
- Stats section (500+ Volunteers, 2,500+ Seniors Helped, etc.)
- **ALL buttons are functional**

### 🔐 **Login Page**
- Exact replica of Image 3
- Toggle between Email and Phone login
- Password visibility toggle
- "Remember Me" checkbox
- "Forgot Password?" link
- **OTP verification system** - Sends OTP to email or phone
- "Create an account" link

### 📝 **Signup Page**
- Exact replica of Image 2
- First Name, Last Name fields
- Email OR Phone (user can use either)
- Password with strength indicator
- Password requirements checklist
- Confirm Password with match validation
- Terms & Privacy Policy checkbox
- **OTP verification system**
- "Log in" link for existing users

### 🔢 **OTP Verification Page**
- 6-digit OTP input with auto-focus
- Paste support for OTP
- Resend OTP with 30-second timer
- Validates OTP against stored value
- Shows masked contact info

---

## 🎯 All Buttons Are Functional

| Button | Action |
|--------|--------|
| Navigation Links | Navigate to respective pages |
| Login Button | Opens login page |
| Contact Support | Navigates to contact page |
| Send Message | Validates and submits form |
| Call Support | Opens phone dialer |
| Email Us | Opens email client |
| Visit Office | Opens Google Maps |
| Learn More (Services) | Shows service details toast |
| Sign Up Now | Navigates to signup page |
| Login/Signup Submit | Sends OTP and navigates to verification |
| Verify OTP | Validates and completes login/signup |
| Resend OTP | Generates new OTP |
| All Footer Links | Navigate to respective pages |

---

## 🔐 OTP Verification Flow

### For Signup:
1. User fills signup form (Email OR Phone required)
2. Clicks "Sign Up" → OTP is generated and displayed
3. User enters 6-digit OTP
4. On success → Account created → Redirected to login

### For Login:
1. User selects Email or Phone
2. Enters credentials
3. Clicks "Login" → OTP is generated and displayed
4. User enters 6-digit OTP
5. On success → Logged in → Redirected to home

**Note:** In production, OTP would be sent via actual email/SMS. For demo, it's shown in toast notification.

---

## 📁 Project Structure

```
/mnt/okcomputer/output/app/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx    # Top navigation bar
│   │   └── Footer.tsx        # Site footer
│   ├── pages/
│   │   ├── Home.tsx          # Home/Contact page
│   │   ├── Services.tsx      # Services page
│   │   ├── Volunteers.tsx    # Volunteers page
│   │   ├── Contact.tsx       # Extended contact page
│   │   ├── Login.tsx         # Login with OTP
│   │   ├── Signup.tsx        # Signup with OTP
│   │   └── OTPVerification.tsx # OTP verification
│   ├── App.tsx               # Main router
│   └── index.css             # Global styles
├── public/                    # Images
└── dist/                      # Production build
```

---

## 🎨 Design System

### Colors:
- Primary Orange: `#F97316`
- Primary Blue: `#1E3A5F`
- Background: Gradient from `#E0F2FE` to `#F0F9FF`

### Typography:
- Headings: Poppins
- Body: Inter

---

## 👥 Credits

**Developed by:** Nupur Ingale, Anjali Mare & Payal Choudhary  
**Institution:** St John College of Engineering and Management

---

## 🚀 For GitHub

1. Copy all files from `/mnt/okcomputer/output/app/`
2. Push to your GitHub repository
3. The `dist` folder contains the production build
4. Deploy using GitHub Pages, Netlify, or Vercel

---

## 📝 Notes

- All images are custom-generated to match the reference images
- OTP system uses sessionStorage for demo purposes
- In production, integrate with actual email/SMS services (Twilio, SendGrid, etc.)
- All forms have proper validation
- Responsive design for mobile and desktop
