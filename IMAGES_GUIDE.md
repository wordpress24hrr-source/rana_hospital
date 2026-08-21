# Hospital Images Guide

This guide explains all the images needed for the Rana Hospital website and where to add them.

## 📁 Image Directory Structure

All images should be placed in the `/images/` folder in your website directory.

```
rana hospital/
├── images/
│   ├── hospital-main.jpg
│   ├── hospital-reception.jpg
│   ├── hospital-room.jpg
│   ├── hospital-lab.jpg
│   ├── hospital-operation.jpg
│   ├── hospital-consulting.jpg
│   ├── hospital-pharmacy.jpg
│   ├── doctor-sushma-rana.jpg
│   ├── doctor-sapna-rana.jpg
│   └── doctor-ml-bassi.jpg
├── index.html
├── styles.css
└── ...other files
```

## 🖼️ Image Requirements

### 1. Hospital Building Images

#### `hospital-main.jpg` - **IMPORTANT**
- **Size:** 600x400 pixels (or larger)
- **Location:** Used on home page hero section and about page
- **Description:** Main building/exterior view of Rana Hospital
- **Usage:** Homepage banner, About page header image
- **Format:** JPG, PNG recommended
- **File Size:** Under 500KB

#### `hospital-reception.jpg`
- **Size:** 400x300 pixels
- **Location:** Gallery section on home page, About page
- **Description:** Hospital reception/lobby area
- **Format:** JPG or PNG
- **Quality:** Professional, well-lit

#### `hospital-room.jpg`
- **Size:** 400x300 pixels
- **Location:** Gallery section, Facilities gallery
- **Description:** Patient ward/room with bed and medical equipment
- **Format:** JPG or PNG
- **Quality:** Clean, modern room setup

#### `hospital-lab.jpg`
- **Size:** 400x300 pixels
- **Location:** Gallery section, Facilities gallery
- **Description:** Diagnostic laboratory/pathology lab
- **Format:** JPG or PNG
- **Quality:** Show modern lab equipment

#### `hospital-operation.jpg`
- **Size:** 400x300 pixels
- **Location:** Home page gallery
- **Description:** Operation theatre or medical procedure room
- **Format:** JPG or PNG
- **Quality:** Professional, clean environment

#### `hospital-consulting.jpg`
- **Size:** 400x300 pixels
- **Location:** Gallery section, Facilities gallery
- **Description:** Doctor consulting room/clinic area
- **Format:** JPG or PNG
- **Quality:** Professional consultation setup

#### `hospital-pharmacy.jpg`
- **Size:** 400x300 pixels
- **Location:** Gallery section, Facilities gallery
- **Description:** Hospital pharmacy/medicine counter
- **Format:** JPG or PNG
- **Quality:** Well-organized medicines/pharmacy

### 2. Doctor Profile Images

#### `doctor-sushma-rana.jpg`
- **Size:** 300x300 pixels (Square)
- **Location:** Doctors page, Home page doctor preview
- **Description:** Professional photo of Dr. Sushma Rana
- **Role:** Gynaecologist & Obstetrician
- **Format:** JPG or PNG
- **Quality:** Professional headshot/portrait

#### `doctor-sapna-rana.jpg`
- **Size:** 300x300 pixels (Square)
- **Location:** Doctors page, Home page doctor preview
- **Description:** Professional photo of Dr. Sapna Thakur Rana
- **Role:** Paediatrician
- **Format:** JPG or PNG
- **Quality:** Professional headshot/portrait

#### `doctor-ml-bassi.jpg`
- **Size:** 300x300 pixels (Square)
- **Location:** Doctors page, Home page doctor preview
- **Description:** Professional photo of Dr. M. L. Bassi
- **Role:** General Physician
- **Format:** JPG or PNG
- **Quality:** Professional headshot/portrait

## 📷 How to Get Images

### Option 1: Use Your Own Hospital Photos
- Take professional photos of your hospital facilities
- Photograph doctors with proper consent and professional attire
- Ensure lighting is good and images are high quality
- Get permissions from patients/staff before using images

### Option 2: Use Stock Photos
Use free/paid stock photo websites:
- **Unsplash** (https://unsplash.com) - Free
- **Pexels** (https://www.pexels.com) - Free
- **Pixabay** (https://pixabay.com) - Free
- **Shutterstock** (https://www.shutterstock.com) - Paid
- **Getty Images** (https://www.gettyimages.com) - Paid

Search for:
- "Hospital interior"
- "Medical facility"
- "Hospital laboratory"
- "Doctor portrait"
- "Hospital room"

### Option 3: Professional Photography
Hire a professional photographer to:
- Photograph hospital facilities
- Take professional portraits of doctors
- Create a professional image portfolio

## 🎨 Image Optimization Tips

### Before Uploading:

1. **Resize Images**
   - Use tools like Photoshop, GIMP, or online tools
   - Resize to recommended dimensions above
   - Maintain aspect ratio

2. **Compress Images**
   - Use TinyPNG (https://tinypng.com)
   - Use ImageOptim (for Mac)
   - Reduce file size without losing quality

3. **Format Conversion**
   - Use JPG for photographs
   - Use PNG for images with transparency
   - Recommended: 80-90% quality for JPG

4. **File Naming**
   - Use lowercase letters and hyphens
   - Match exactly with the filenames above
   - Example: `hospital-main.jpg` NOT `Hospital Main.jpg`

## 📝 Where Images Appear on Website

### Home Page (index.html)
1. **Hero Section**
   - `hospital-main.jpg` - Large banner image at top
   - Size: Full width, 400px height

2. **Gallery Section**
   - All 6 facility images in 3-column grid
   - `hospital-reception.jpg`
   - `hospital-room.jpg`
   - `hospital-lab.jpg`
   - `hospital-operation.jpg`
   - `hospital-consulting.jpg`
   - `hospital-pharmacy.jpg`

3. **Doctor Preview Cards**
   - `doctor-sushma-rana.jpg`
   - `doctor-sapna-rana.jpg`
   - `doctor-ml-bassi.jpg`
   - Circular profile images

### About Page (about.html)
1. **About Section**
   - `hospital-main.jpg` - Hospital building image

2. **Facilities Gallery**
   - `hospital-room.jpg`
   - `hospital-lab.jpg`
   - `hospital-consulting.jpg`
   - `hospital-pharmacy.jpg`

### Doctors Page (doctors.html)
1. **Doctor Detail Cards**
   - `doctor-sushma-rana.jpg`
   - `doctor-sapna-rana.jpg`
   - `doctor-ml-bassi.jpg`
   - Large professional photos

## ⚠️ Important Notes

1. **File Names Matter**
   - Image filenames must match EXACTLY as shown in this guide
   - Case-sensitive on Linux servers
   - Use hyphens, not underscores or spaces

2. **Image Quality**
   - Use high-quality professional images
   - Avoid blurry or low-resolution photos
   - Ensure good lighting in photos

3. **Copyright & Permissions**
   - Ensure you have rights to use images
   - Get model releases for doctor/staff photos
   - Use royalty-free stock photos appropriately

4. **Responsive Design**
   - Images automatically scale on mobile devices
   - Use images that work at different sizes
   - Avoid text embedded in images

## 🔧 How to Upload Images

### Method 1: Using File Manager
1. Open file manager on your computer
2. Navigate to website folder: `/home/linux/Videos/wordpress24/rana hospital/`
3. Open `images` folder
4. Copy your images into this folder

### Method 2: Using Visual Studio Code
1. Right-click on `images` folder in VS Code
2. Select "Reveal in Explorer"
3. Copy/paste images into the folder
4. Images will automatically appear in website

### Method 3: Using FTP (For Web Server)
1. Connect to your web server via FTP
2. Upload images to `/images/` directory
3. Verify file names match exactly

## ✅ Verification Checklist

After adding images:
- [ ] All 10 image files are in `/images/` folder
- [ ] File names match exactly (lowercase, with hyphens)
- [ ] All images are in JPG or PNG format
- [ ] File sizes are under 500KB each
- [ ] Images are optimized for web
- [ ] Open index.html and verify images appear
- [ ] Check on mobile device (responsive)
- [ ] All gallery images load correctly
- [ ] Doctor photos appear on doctors page
- [ ] No broken image icons (⚠️) visible

## 🐛 Troubleshooting

### Images Not Showing?

**Problem:** Images appear as broken icons or placeholder icons
**Solutions:**
1. Check file names - must match EXACTLY
2. Check file location - must be in `/images/` folder
3. Check file format - must be JPG or PNG
4. Try refreshing page (Ctrl+F5 or Cmd+Shift+R)
5. Check browser console for error messages

### Image Quality Issues?

**Problem:** Images look blurry or stretched
**Solutions:**
1. Resize images to recommended dimensions
2. Use higher resolution source images
3. Check image compression settings
4. Use proper aspect ratios

### Page Loading Slow?

**Problem:** Website takes too long to load
**Solutions:**
1. Compress images more (use TinyPNG)
2. Reduce image file sizes
3. Use smaller dimensions
4. Lazy load images if many

## 📞 Support

For more help:
- Contact your web hosting provider
- Consult image optimization tools
- Visit web development tutorials
- Reach out to Rana Hospital team

---

**Last Updated:** August 2024
**Version:** 1.0
