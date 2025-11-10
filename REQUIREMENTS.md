# MedVerifyNG - System Requirements

## Functional Requirements

### Core Features
- **FR-1**: Manual medicine search by product name or NAFDAC registration number
- **FR-2**: Barcode/QR code scanning using device camera
- **FR-3**: Integration with NAFDAC Greenbook for product verification
- **FR-4**: MAS (Mobile Authentication Service) helper with SMS guidance
- **FR-5**: Recent verification history (last 20 lookups)
- **FR-6**: Offline-first architecture with local caching
- **FR-7**: Multi-language support (English + i18n scaffolding)
- **FR-8**: Product verification results with clear status indicators
- **FR-9**: Direct links to authoritative NAFDAC sources

### User Requirements
- **UR-1**: Users shall verify medicine authenticity within 10 seconds
- **UR-2**: App shall work on low-end Android devices (2GB RAM minimum)
- **UR-3**: App shall function with intermittent connectivity
- **UR-4**: Interface shall support users with varying literacy levels
- **UR-5**: Camera scanning shall provide clear visual guidance

## Non-Functional Requirements

### Performance
- **NFR-1**: API response time < 3 seconds for cached queries
- **NFR-2**: API response time < 10 seconds for fresh queries
- **NFR-3**: App startup time < 2 seconds on mid-range devices
- **NFR-4**: Barcode scan detection < 1 second

### Security & Privacy
- **NFR-5**: No storage of user images beyond processing
- **NFR-6**: No collection of SMS contents or MAS codes
- **NFR-7**: Anonymous usage analytics only (with opt-out)
- **NFR-8**: HTTPS/TLS for all API communications
- **NFR-9**: Compliance with Nigeria Data Protection Regulation (NDPR)

### Accessibility
- **NFR-10**: WCAG 2.1 Level AA compliance
- **NFR-11**: Screen reader support for all features
- **NFR-12**: Minimum touch target size: 44x44 points
- **NFR-13**: Adjustable text sizes (Dynamic Type support)

### Compatibility
- **NFR-14**: Android 8.0+ (API level 26+)
- **NFR-15**: iOS 13.0+
- **NFR-16**: Support for 4-inch to 7-inch screens

## Technical Requirements

### Development Environment
- Node.js 18+ LTS
- Yarn 1.22+
- Expo SDK 50+
- PostgreSQL 15+
- Docker & Docker Compose
- Git 2.30+

### Build & Deployment
- TypeScript 5.1+ (strict mode)
- ES2020 target
- Tree-shaking enabled
- Source maps for debugging
- Automated CI/CD via GitHub Actions

### Database
- PostgreSQL 15+ with pg driver
- Connection pooling enabled
- Automatic migration scripts
- Regular backups (production)

## Regulatory & Compliance

### NAFDAC Integration
- **REG-1**: All verification must reference NAFDAC Greenbook
- **REG-2**: MAS guidance must match official NAFDAC instructions
- **REG-3**: Disclaimer required: "Visual screening only"
- **REG-4**: Direct reporting channel to NAFDAC for suspected counterfeits

### Data Protection (NDPR)
- **REG-5**: Privacy policy accessible in-app
- **REG-6**: User consent for analytics
- **REG-7**: Right to delete cached data
- **REG-8**: No data sharing with third parties

## Constraints

### Technical Constraints
- Must use free-tier services for MVP
- Database hosted locally (no cloud dependency initially)
- Limited to 100 requests/minute per client (rate limiting)

### Business Constraints
- MVP buildable in 30 hours by junior developer
- Zero operational cost for first 1,000 users
- No external API dependencies beyond NAFDAC public endpoints

## Assumptions
- NAFDAC Greenbook remains publicly accessible
- Users have Android/iOS devices with camera
- Average network speed: 3G or better
- Users understand basic smartphone operation
