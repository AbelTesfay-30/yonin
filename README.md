# Yonin Dental Clinic Website

A professional, fully responsive dental clinic website with modern design and functionality.

## 📁 File Structure

```
Yonin/
├── index.html          - Homepage
├── about.html          - About Us page
├── services.html       - Services page
├── appointment.html    - Book Appointment page
├── contact.html        - Contact Us page
├── gallery.html        - Gallery page (optional)
├── blog.html           - Blog page (optional)
├── style.css           - Main stylesheet
├── script.js           - Main JavaScript file
├── appointment.js      - Appointment form handler
├── contact.js          - Contact form handler
└── README.md           - This file
```

## ✨ Features

- **Fully Responsive Design** - Works on all devices (desktop, tablet, mobile)
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Interactive Navigation** - Sticky navbar with mobile hamburger menu
- **Service Showcase** - Detailed service cards with hover effects
- **Team Section** - Meet the doctors with professional profiles
- **Testimonials Slider** - Auto-rotating patient reviews
- **Contact Forms** - Validated appointment and contact forms
- **Google Maps Integration** - Easy location finding
- **Social Media Links** - Connect on multiple platforms

## 🎨 Design Elements

- **Color Scheme:**
  - Primary: #2c7da0 (Blue)
  - Secondary: #61a5c2 (Light Blue)
  - Dark: #012a4a (Navy)
  - Light: #f8f9fa (Off-white)

- **Typography:**
  - Headings: Poppins (Google Fonts)
  - Body: Open Sans (Google Fonts)

- **Icons:** Font Awesome 6.4.0

## 🚀 Getting Started

1. Open `index.html` in your web browser
2. All files are linked and ready to use
3. No build process or dependencies required

## 📱 Pages Overview

### Home (index.html)
- Hero section with call-to-action
- Services preview grid
- About clinic section
- Patient testimonials
- CTA banner

### About (about.html)
- Clinic story
- Mission, Vision, Values
- Team members
- Facility photos
- Why choose us

### Services (services.html)
- Detailed service cards
- Service descriptions
- Pricing information
- Book appointment CTAs

### Appointment (appointment.html)
- Booking form with validation
- Service selection
- Date and time picker
- Contact information

### Contact (contact.html)
- Contact form
- Location map
- Contact details
- Social media links

## 🔧 Customization

### Update Contact Information
Edit the following in all HTML files:
- Phone: `0914803280`
- Email: `azaheltrading@gmail.com`
- Hours: `Mon-Sat: 9AM-6PM`

### Change Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #2c7da0;
    --secondary-color: #61a5c2;
    /* ... other colors */
}
```

### Add/Remove Services
Edit the services section in `services.html` and `index.html`

## 📝 Form Handling

The forms currently use JavaScript validation and console logging.
To connect to a backend:

1. Update `appointment.js` - Replace the setTimeout with actual API call
2. Update `contact.js` - Replace the setTimeout with actual API call

Example:
```javascript
// Replace this:
setTimeout(() => { /* ... */ }, 1500);

// With this:
fetch('/api/appointment', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => { /* handle success */ });
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

This project is created for Yonin Dental Clinic.

## 👨‍💻 Development

All CSS and JavaScript files are in the root directory for easy access and modification.

- `style.css` - All styles in one file
- `script.js` - Main functionality (navigation, testimonials, animations)
- `appointment.js` - Appointment form logic
- `contact.js` - Contact form logic

## 🎯 Next Steps

1. Add your actual clinic photos
2. Update team member information
3. Connect forms to your backend/email service
4. Add Google Analytics tracking
5. Set up hosting (Netlify, Vercel, or traditional hosting)
6. Configure domain name
7. Add SSL certificate

## 📞 Support

For questions or support, contact: azaheltrading@gmail.com
