# 🏢 Data Centre Inventory Management System

A comprehensive, offline-capable web application for managing data centre infrastructure including devices, racks, cables, and inventory tracking.

## ✨ Features

### 📊 Dashboard
- Real-time statistics on total devices, racks, cables
- Monthly inward/outward tracking
- Recent activity feed with timestamps
- Quick overview of all operations

### 📥 Inward Device Tracking
- Record new device arrivals
- Track serial numbers and device types
- Device location recording (Hall/Building/Row)
- Upload device images and documentation
- Vendor/supplier management
- Full device history

### 📤 Outward Device Tracking
- Record device departures
- Track outward reasons (Disposal, Return, Repair, Upgrade, Relocation)
- Recipient/department assignment
- Date-based filtering
- Comprehensive outward history

### 🖥️ Device & Rack Management
- Assign devices to specific racks
- Track RU (Rack Unit) positions and heights
- Physical location tracking (Building/Hall/Row/Aisle)
- Device status management (Active, Inactive, Under Maintenance)
- Visual device assignment tracking

### 🗂️ Rack Visualization
- Visual rack layout display (42U standard racks)
- See occupied and empty positions
- Device information overlay
- Location details in rack view
- Click to view device images

### 🔌 Cable Management
- Complete cable inventory system
- Cable types: Ethernet, Fiber, Power, Serial, SAS, HDMI, USB, Coaxial
- Cable identification and labeling
- Physical specifications (Length, Color)
- Connection tracking (From/To locations)
- **Physical location tracking** (Conduit/Tray/Route)
- Status management (Active, Spare, Damaged, Decommissioned)
- Installation date tracking

### 📊 Activity Logs
- Complete audit trail of all operations
- Timestamp and user tracking
- Date range filtering
- CSV export functionality
- Comprehensive report generation

### 🔴 Offline Access
- **Full offline functionality** with Service Worker
- Online/Offline status badge (🟢 Online / 🔴 Offline Mode)
- Automatic data persistence using localStorage
- Automatic sync when connection is restored
- No data loss in offline mode

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/FLICK105/inventory-manager.git
   cd inventory-manager
   ```

2. **Open in browser**
   - Simply open `index.html` in a modern web browser
   - No server or build process required
   - Works on Windows, Mac, Linux

3. **Enable offline mode**
   - Service Worker automatically registers on first load
   - Application caches itself for offline access
   - Works without internet connection

### Browser Requirements
- Modern browser with ServiceWorker support
- Minimum: Chrome 40+, Firefox 44+, Safari 11+, Edge 17+
- LocalStorage support (standard in all modern browsers)

## 💾 Data Storage

### LocalStorage
- All data is stored in browser's localStorage
- Persistent across sessions
- No server required
- Data remains even after browser restart

### Offline Support
- Service Worker caches the entire application
- Works completely offline
- Automatic sync when online
- Status indicator shows connection status

## 📱 Usage Guide

### Recording Inward Device
1. Navigate to "📥 Inward" section
2. Click "+ New Inward Entry"
3. Fill device details:
   - Name/Model (e.g., Dell PowerEdge R750)
   - Serial Number
   - Device Type (Server, Switch, Storage, UPS, etc.)
   - Quantity
   - Vendor/Supplier
   - **Device Location** (Hall-A, Building-1, Row-3)
   - Optional: Upload image and documentation
4. Click "Save Inward Entry"

### Recording Outward Device
1. Navigate to "📤 Outward" section
2. Click "+ New Outward Entry"
3. Select device from inward entries
4. Fill outward details:
   - Outward Date
   - Reason (Disposal, Return, Repair, etc.)
   - Recipient/Department
   - Optional: Notes/Comments
5. Click "Record Outward"

### Assigning Device to Rack
1. Navigate to "🖥️ Devices" section
2. Click "+ Assign Device to Rack"
3. Select device and fill:
   - Rack Number (e.g., RACK-A1)
   - RU Position (starting unit number)
   - RU Height (1-n units)
   - **Physical Location** (Building-A/Hall-1/Row-3/Aisle-B)
   - Device Status
4. Click "Assign to Rack"

### Managing Cables
1. Navigate to "🔌 Cables" section
2. Click "+ New Cable Entry"
3. Fill cable details:
   - Cable Type (Ethernet, Fiber, Power, etc.)
   - Cable ID/Label
   - Length and Color
   - From Location (Source device/port)
   - To Location (Destination device/port)
   - **Physical Location** (Conduit-A2, Cable-Tray-Row3, etc.)
   - Status
   - Installation Date
4. Click "Save Cable Entry"

### Viewing Racks
1. Navigate to "🗂️ Racks" section
2. Select rack from dropdown
3. View visual layout with:
   - Device positions
   - RU allocations
   - Physical locations
   - Device details on hover

### Exporting Reports
1. Navigate to "📊 Logs" section
2. Select date range (optional)
3. Click "📥 Export Report"
4. CSV file downloads with complete activity history

## 🔒 Data Security

- **Local Storage Only**: All data stored in browser, not sent to servers
- **No Authentication Required**: Single user per browser
- **Backup**: Manually export data via logs section
- **Clear Data**: Can clear via browser DevTools → Application → Storage → LocalStorage

## 🎨 Interface Features

### Color Coding
- 🟢 **Active**: Green badges
- 🔴 **Inactive**: Red badges
- 🟡 **Maintenance**: Orange badges
- 🔵 **Spare**: Blue badges

### Status Indicators
- 🟢 **Online**: Green status badge (top-right)
- 🔴 **Offline**: Red status badge (top-right)

### Responsive Design
- Desktop: Full layout with all features
- Tablet: Optimized grid layout
- Mobile: Stacked layout with mobile-friendly forms

## 📊 Device Types Supported

- Server
- Network Switch
- Storage
- UPS (Uninterruptible Power Supply)
- Firewall
- Router
- Other

## 🔌 Cable Types Supported

- Ethernet (Cat5e/Cat6/Cat6a)
- Fiber Optic
- Power Cable
- Serial Cable
- SAS Cable
- HDMI
- USB
- Coaxial
- Other

## 📈 Activity Tracking

Every operation is logged with:
- Timestamp (Date & Time)
- Action Type
- Device/Cable Name
- Operation Details
- User Name

## 🔧 Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: Browser LocalStorage
- **Offline**: Service Worker
- **No Dependencies**: Fully self-contained

## 📝 File Structure

```
inventory-manager/
├── index.html           # Main application file
├── service-worker.js    # Offline support
├── README.md           # This file
└── LICENSE             # License file
```

## 🤝 Contributing

Contributions are welcome! Areas for enhancement:
- User authentication
- Cloud synchronization
- Advanced reporting
- Mobile app version
- Email notifications

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🐛 Troubleshooting

### Service Worker Not Working
1. Check browser console (F12 → Console)
2. Ensure HTTPS (or localhost for development)
3. Clear browser cache and reload

### Data Not Persisting
1. Check LocalStorage is enabled
2. Not in private/incognito mode
3. Browser settings allow local storage

### Offline Mode Not Activating
1. First load must be online
2. Service Worker takes time to register
3. Hard refresh (Ctrl+Shift+R) after first load

## 📞 Support

For issues or feature requests, please open an issue on GitHub.

---

**Made with ❤️ for efficient data centre management**