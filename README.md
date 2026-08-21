# Rana Hospital Website

A complete, professional, and responsive hospital website for Rana Hospital, Kalka, Haryana.

## ⚠️ Educational Purpose Only

**This website is created for educational purposes only.** It is a demonstration project showcasing web development skills, HTML5, CSS3, JavaScript, and responsive design principles. This template is designed to be a learning resource and educational example for building professional hospital/healthcare websites.

**Disclaimer:** This is not an official website for Rana Hospital and is intended for learning and reference purposes only. Any resemblance to an actual hospital website is for educational demonstration only.

## 📋 Website Structure

### Pages
1. **index.html** - Home Page
   - Hero section with call-to-action buttons
   - Emergency contact banner
   - Features section (Why Choose Rana Hospital)
   - Services overview
   - Doctor profiles preview
   - Testimonials
   - Call-to-action section

2. **about.html** - About Hospital
   - Hospital introduction and mission/vision
   - Core values section
   - Facilities overview
   - Team statistics
   - Comprehensive information about the hospital

3. **services.html** - Services & Departments
   - General Medicine
   - Gynaecology & Obstetrics
   - Paediatrics
   - Diagnostic Services
   - Pharmacy & Medications
   - Emergency Services

4. **doctors.html** - Doctor Profiles
   - Dr. Sushma Rana (Gynaecologist & Obstetrician)
   - Dr. Sapna Thakur Rana (Paediatrician)
   - Dr. M. L. Bassi (General Physician)
   - Detailed qualifications, experience, and specialties
   - OPD timings and appointment booking links

5. **appointments.html** - Appointment Booking
   - Online appointment booking form
   - Doctor selection
   - Date and time slot selection
   - Appointment information section
   - Benefits of online booking

6. **contact.html** - Contact Information
   - Complete contact details
   - Contact form
   - Google Maps integration
   - Quick contact options
   - FAQ section
   - Social media links

### Assets & Files
- **styles.css** - Complete styling for all pages
  - Responsive design for mobile, tablet, and desktop
   - Color scheme: Medical green (#087f5b), warm yellow (#ffb703), and soft mint surfaces
  - Professional medical website design
  
- **script.js** - JavaScript functionality
  - Mobile menu toggle
  - Form validation and submission handling
  - Scroll animations
  - Date validation for appointments
  - Phone number formatting
  - Scroll-to-top button

- **images/** - Hospital images directory
  - Hospital facility photos
  - Doctor profile photos
  - Gallery images

- **IMAGES_GUIDE.md** - Comprehensive guide for adding hospital images

## 🖼️ Images Section

The website includes image galleries and doctor profiles with photo support:

### Image Locations on Website:
- **Home Page:** Hero image banner, 6-image gallery, doctor previews
- **About Page:** Hospital building photo, 4-image facilities gallery
- **Doctors Page:** Full-size professional doctor photos

### Current Image Setup:
The live pages use direct Unsplash image URLs for realistic hospital and healthcare photography. The local `/images/` folder is intentionally preserved with SVG illustrations as an offline fallback and as a base for replacing the remote photos with original hospital images.

The remote images are loaded from Unsplash with crop and quality parameters. Internet access is required to display them. For a fully offline version, change each remote `src` in the HTML files back to the matching SVG file in `/images/`.

### How to Add Images:
1. See **IMAGES_GUIDE.md** for detailed instructions
2. Place original images in the `/images/` folder
3. Update the matching `src` attributes in the HTML files
4. Recommended: 1200px wide for the hero, 900px wide for gallery images, and square or portrait crops for doctor photos

## 🎨 Design Features

### Color Scheme
- Primary Color: #087f5b (Medical Green)
- Secondary Color: #ffb703 (Warm Yellow)
- Text Color: #29423a (Deep Green Gray)
- Background: #fbfdfb (Soft White)
- Typography: DM Sans with Plus Jakarta Sans headings

### Responsive Design
- Mobile First Approach
- Breakpoints: 1024px, 768px, 480px
- Flexible Grid Layouts
- Mobile-optimized navigation with hamburger menu

### Features
- Modern, professional design
- Easy navigation
- Quick contact buttons
- Emergency information prominently displayed
- Patient testimonials
- FAQ section
- Social media integration
- Form validation
- Smooth animations and transitions

## 📱 Hospital Information

**Hospital Name:** Rana Hospital, Kalka

**Address:** Main Bazar, 518/B, Old Kalka–Shimla Road, near Canara Bank, Kalka, Haryana 133302

**Phone:** 01733 220 749

**Hours:** 10:00 AM - 10:00 PM (Daily)

**Emergency:** 24/7 Available

### Doctors
1. **Dr. Sushma Rana** - Gynaecologist & Obstetrician (OPD: Mon-Sat, 3-6 PM)
2. **Dr. Sapna Thakur Rana** - Paediatrician (OPD: Daily, 10 AM-2 PM)
3. **Dr. M. L. Bassi** - General Physician (OPD: Daily, 9 AM-12 PM, 4-8 PM)

## 🚀 Getting Started

1. **Open the website:**
   - Open `index.html` in your web browser

2. **Navigate through pages:**
   - Use the navigation menu at the top
   - Or use the links in buttons and footer

3. **Book an appointment:**
   - Click "Book Appointment" button
   - Fill in the form with your details
   - Select your preferred doctor and time
   - Submit the form

4. **Contact the hospital:**
   - Use the contact form on the Contact page
   - Call: 01733 220 749
   - WhatsApp: Available for quick response
   - Visit: Kalka, Haryana

## 🛠️ Customization Guide

### To update hospital information:
1. Open any HTML file
2. Find the hospital details section
3. Replace with your actual information
4. Update phone numbers, addresses, and email

### To add doctor information:
1. Edit `doctors.html`
2. Update doctor names, qualifications, and specialties
3. Add doctor images in placeholder sections

### To change colors:
1. Open `styles.css`
2. Find `:root` section at the top
3. Update color variables:
   - `--primary-color`
   - `--secondary-color`
   - `--success-color`, etc.

### To add/remove services:
1. Edit `services.html`
2. Add or remove service-detail-item sections
3. Update service icons (Font Awesome icons)

### To add social media links:
1. Find `<a href="...">` in footer or social section
2. Replace URLs with your social media profiles
3. Update social media handles

## 📧 Form Handling

### Appointment Form
- **Fields:** Name, Email, Phone, Age, Gender, Doctor, Date, Time, Reason, Symptoms
- **Validation:** Email format, phone format, future date
- **Submission:** Currently logs to console (integrate with backend for email)

### Contact Form
- **Fields:** Name, Email, Phone, Subject, Message, Inquiry Type
- **Validation:** Required fields, email format, phone format
- **Submission:** Currently logs to console (integrate with backend for email)

## 🔧 Integration Tips

### Connect with Email Service:
1. Replace form submission in `script.js` with actual backend call
2. Use services like Formspree, EmailJS, or your own backend API

### Add Google Analytics:
1. Uncomment the Google Analytics section in `script.js`
2. Replace 'YOUR_TRACKING_ID' with your tracking ID

### Setup Contact Form Notifications:
1. Integrate with email service (Gmail, Outlook, etc.)
2. Configure automatic email notifications for new submissions

## 📞 Support & Contact

For assistance with the website:
- Contact: 01733 220 749
- Email: info@ranahospitalkalka.com
- Visit: Main Bazar, Kalka, Haryana 133302

## 🎓 Educational Project Information

### Project Purpose
This website project is **created for educational purposes only** to demonstrate:
- HTML5 semantic structure and best practices
- CSS3 responsive design and modern styling
- JavaScript form validation and interactivity
- Mobile-first development approach
- Professional web design principles for healthcare sector

### Learning Outcomes
Students and developers working with this project will learn:
✅ How to build a complete multi-page website
✅ Responsive design implementation (mobile, tablet, desktop)
✅ Form handling and validation
✅ CSS Grid and Flexbox layouts
✅ JavaScript event handling and DOM manipulation
✅ Accessibility and semantic HTML
✅ Professional website structure and organization
✅ Image optimization and integration

### Customization for Real Use
While this is an educational template, it can be customized for real hospitals by:
1. Replacing placeholder information with actual hospital details
2. Integrating with real email services (Formspree, SendGrid, etc.)
3. Adding database backend for appointment management
4. Implementing user authentication
5. Adding payment gateway for online consultations
6. Integrating with hospital management systems

### Not Intended For
❌ Direct commercial use without proper authorization
❌ Impersonation of actual hospitals
❌ Unauthorized use of real hospital information
❌ Distribution without proper attribution

## 📝 License & Disclaimer

**This website is created for educational purposes only.** It is a demonstration project showcasing web development skills and is intended as a learning resource.

**Disclaimer:** 
- This is not an official website for Rana Hospital
- Any resemblance to an actual hospital website is for educational demonstration only
- This template is provided as-is for learning purposes
- For commercial use, proper authorization and customization are required

---

**Last Updated:** August 2024
**Version:** 1.0
**Purpose:** Educational Web Development Project
**Educational Project:** ✅ YES
# rana_hospital
