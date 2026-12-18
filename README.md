# Stayora

A luxury resort & hotel management web application template featuring a guest-facing booking website and an interactive admin dashboard, built with vanilla HTML, CSS, and JavaScript.

## Features

### Guest Website (`client/`)
- **Home (`index.html`)**: Hero showcase, availability check bar, featured rooms, resort highlights, and reviews.
- **Rooms (`rooms.html`)**: Displays available & published rooms with **6 rooms per page pagination** (`?page=...` URL sync).
- **Room Details (`room.html`)**: Detailed room gallery, capacity, bed configuration, size, nightly rate, amenities, and direct booking link.
- **Booking Flow (`booking.html` & `booking-confirmation.html`)**: Multi-step reservation flow (stay details, room selection, guest info, review) with live summary and booking reference generation.
- **Resort Pages**: Curated **Experiences** (`experiences.html`), **Facilities** (`facilities.html`), filterable **Gallery** with lightbox (`gallery.html`), and **Contact** (`contact.html`).

### Admin Panel (`admin/`)
- **Dashboard (`dashboard.html`)**: Resort overview and key metrics.
- **Rooms (`rooms.html`)**: Manage room inventory, pricing, availability status, and publishing state.
- **Categories (`categories.html`)**: Create, edit, and manage room categories.
- **Bookings (`bookings.html`)**: Review, approve, reject, and assign rooms to guest booking requests.
- **Enquiries (`enquiries.html`)**: Manage and respond to guest enquiries.

### Shared Data & Persistence (`data.js`)
- Uses static demo seed data (`STAYORA` & `SEED`) backed by browser `localStorage` (`stayora_admin_demo_v1`), allowing updates in the admin panel to reflect immediately on the guest website.

## Project Structure

```text
stayora/
├── data.js                     # Shared demo data, state & localStorage DB helpers
├── README.md
├── client/                     # Guest-facing website
│   ├── index.html
│   ├── rooms.html
│   ├── room.html
│   ├── booking.html
│   ├── booking-confirmation.html
│   ├── experiences.html
│   ├── facilities.html
│   ├── gallery.html
│   ├── contact.html
│   ├── data.js
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── main.js
│       └── site.js
└── admin/                      # Admin dashboard
    ├── index.html
    ├── dashboard.html
    ├── rooms.html
    ├── categories.html
    ├── bookings.html
    ├── enquiries.html
    ├── css/
    │   └── style.css
    └── js/
        ├── bookings.js
        ├── categories.js
        ├── dashboard.js
        ├── enquiries.js
        ├── layout.js
        ├── rooms.js
        └── utils.js
```

## Getting Started

Because this is a static frontend project, no build step or package installation is required.

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/stayora.git
   cd stayora
   ```

2. **Serve the project locally** (choose any option):
   - **VS Code Live Server**: Right-click `client/index.html` and select *Open with Live Server*.
   - **Python**:
     ```bash
     python -m http.server 5500
     ```
   - **Node.js**:
     ```bash
     npx serve .
     ```

3. **Open in browser**:
   - Guest Website: `http://localhost:5500/client/index.html`
   - Admin Panel: `http://localhost:5500/admin/index.html`

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **State / Storage**: Browser `localStorage` (demo mode)
- **Typography & Icons**: Google Fonts (`Playfair Display`, `Inter`), Lucide Icons (admin)
