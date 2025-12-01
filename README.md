# Personal Portfolio Website

A clean, modern portfolio website showcasing professional experience, travel adventures, reading lists, and favorite podcasts.

🌐 **Live Site**: [dhaliwalharneet1993-eng.github.io/personal-website](https://dhaliwalharneet1993-eng.github.io/personal-website)

## 🌟 Features

- **Work Experience**: Interactive expandable cards with detailed role responsibilities
- **Interactive Travel Map**: Leaflet.js powered map showing 44 countries and 170 cities visited
- **Books Collection**: Curated reading list organized by genre (Classics, Business, Theology, etc.)
- **Podcasts**: Favorite podcast recommendations
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Smooth Animations**: Scroll-triggered animations and smooth navigation

## 🛠️ Technologies Used

- HTML5
- CSS3 (Custom properties, Flexbox, Grid)
- JavaScript (Vanilla)
- [Leaflet.js](https://leafletjs.com/) - Interactive mapping library

## 📁 Project Structure

```
portfolio/
├── index.html              # Main HTML file
├── style.css               # Styles and theme
├── script.js               # JavaScript functionality
├── travel_map_data.json    # Travel map coordinates and data
├── profile-photo.jpg       # Profile image
└── README.md               # This file
```

## 🚀 Quick Start

### Option 1: View Locally

1. Clone the repository:
```bash
git clone https://github.com/dhaliwalharneet1993-eng/personal-website.git
cd personal-website
```

2. Serve with a local server:
```bash
python3 -m http.server 8000
# or
npx serve
```

3. Open your browser to `http://localhost:8000`

### Option 2: Direct Open

Simply open `index.html` in your browser (some features like the travel map work best with a local server).

## 📝 Sections

### 🏢 Work Experience
- **Iron (by Moonpay)** - Operations Manager
- **Crumbs Food Co.** - Contractor (Fixed Term)
- **Numan** - Senior Strategy Manager & Chief of Staff to COO
- **Bain & Company** - Associate Consultant
- **CREANDUM** - Investment Team (Seed & Series A)
- **Picus Capital** - Investment Team (Pre-seed)
- **Trade Republic** - Accounting & Finance Intern
- **KPMG** - Strategy Consultant
- **IBM** - Project Management & Operations Intern

### 🌍 Travel
Interactive map featuring:
- **44 countries** across 6 continents
- **170 cities** visited
- Cluster markers for better visualization
- Click to explore specific locations

### 📚 Books
Organized collections including:
- **Classics**: Dostoevsky, Tolstoy, Brontë sisters, Austen, and more
- **Dystopian Fiction**: Orwell, Huxley
- **Political Philosophy, Economics & History**: Tom Holland, Douglas Murray, Hayek, Sowell
- **Business & Management**: Peter Thiel, Ben Horowitz, Andy Grove
- **War & Holocaust Literature**: Birdsong, Anne Frank, Viktor Frankl
- **Middle Eastern Fiction**: Khaled Hosseini
- **Theology & Religion**: The Bible, Faith Driven Investor, Gospel Culture

### 🎙️ Podcasts
- All-In Podcast (The Besties)
- Lex Fridman Podcast
- Joe Rogan Experience
- Triggernometry
- Winston Marshall
- The Rest Is History
- Jordan Peterson Podcast
- James Orr
- Relatable (Allie Beth Stuckey)

## 🎨 Customization

### Colors
The site uses CSS custom properties defined in `style.css`:

```css
--primary-color: #7a7461;        /* Sage/taupe */
--secondary-color: #a39382;      /* Light taupe */
--accent-color: #8b7355;         /* Warm brown */
```

### Adding Content
- **Work Experience**: Edit the `.work-card` sections in `index.html`
- **Books**: Add new `.book-card` entries with cover images
- **Travel Map**: Update `travel_map_data.json` with new coordinates

## 🔧 Features Explained

### Interactive Work Cards
Click on any work experience card to expand and see detailed responsibilities. Only one card expands at a time for better UX.

### Travel Map
- Uses Leaflet.js with OpenStreetMap tiles
- Marker clustering for better performance
- Custom pin design matching site aesthetics
- Tooltips showing location names

### Responsive Navigation
- Smooth scrolling to sections
- Active section highlighting
- Mobile-friendly hamburger menu (if implemented)

## 📧 Contact

- **Email**: harneet_d@hotmail.co.uk
- **Phone**: +44 7555 183919
- **LinkedIn**: [linkedin.com/in/harneetdhaliwal](https://linkedin.com/in/harneetdhaliwal)

## 🚢 Deployment

This site is deployed on **GitHub Pages**.

To deploy your own version:
1. Fork this repository
2. Go to Settings → Pages
3. Select `main` branch as source
4. Your site will be live at `https://yourusername.github.io/personal-website`

## 📄 License

© 2024 Harneet. All rights reserved.

## 🔄 Version History

- **v2.0** (Nov 2025) - Added interactive travel map, expanded book collection
- **v1.5** (Nov 2025) - Enhanced work experience section with expandable cards
- **v1.0** (Initial) - Basic portfolio structure

## 🙏 Acknowledgments

- Map tiles by [CARTO](https://carto.com/)
- Book covers from [Open Library](https://openlibrary.org/)
- Icons and design inspired by modern portfolio best practices

---

Built with ❤️ by Harneet
