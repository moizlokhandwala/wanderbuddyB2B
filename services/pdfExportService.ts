import { TravelPlan, DayItinerary, Customer } from '../types'

interface PDFExportOptions {
  travelPlan: TravelPlan
  dayItineraries: DayItinerary[]
  customer: Customer | null
  agentInfo: {
    agencyName: string
    agentName: string
    email: string
    phone?: string
  }
  includeTerms?: boolean
  includePricing?: boolean
}

class PDFExportService {
  
  // Generate PDF content as HTML (for print)
  generatePrintableHTML(options: PDFExportOptions): string {
    const { travelPlan, dayItineraries, customer, agentInfo, includeTerms = true, includePricing = true } = options
    
    const totalCost = dayItineraries.reduce((sum, day) => sum + day.totalCost, 0)
    const createdDate = new Date().toLocaleDateString()
    
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${travelPlan.destination} Itinerary - ${customer?.name || 'Customer'}</title>
        <style>
            @media print {
                body { margin: 0; padding: 20px; }
                .no-print { display: none !important; }
                .page-break { page-break-before: always; }
            }
            
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 210mm;
                margin: 0 auto;
                padding: 20px;
                background: white;
            }
            
            .header {
                border-bottom: 3px solid #2563eb;
                padding-bottom: 20px;
                margin-bottom: 30px;
            }
            
            .agency-info {
                display: flex;
                justify-content: space-between;
                align-items: start;
                margin-bottom: 20px;
            }
            
            .agency-details h1 {
                color: #2563eb;
                margin: 0 0 5px 0;
                font-size: 24px;
            }
            
            .agency-details p {
                margin: 2px 0;
                color: #666;
            }
            
            .contact-info {
                text-align: right;
                font-size: 14px;
                color: #666;
            }
            
            .customer-section {
                background: #f8fafc;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 20px;
                border-left: 4px solid #2563eb;
            }
            
            .itinerary-title {
                text-align: center;
                margin: 30px 0;
            }
            
            .itinerary-title h2 {
                color: #1e40af;
                font-size: 28px;
                margin: 0 0 10px 0;
            }
            
            .trip-summary {
                display: flex;
                justify-content: space-around;
                background: #f1f5f9;
                padding: 15px;
                border-radius: 8px;
                margin: 20px 0;
            }
            
            .summary-item {
                text-align: center;
            }
            
            .summary-item .value {
                font-size: 18px;
                font-weight: bold;
                color: #2563eb;
            }
            
            .summary-item .label {
                font-size: 12px;
                color: #666;
                text-transform: uppercase;
            }
            
            .day-section {
                margin: 30px 0;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                overflow: hidden;
            }
            
            .day-header {
                background: #2563eb;
                color: white;
                padding: 15px 20px;
                font-weight: bold;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .day-content {
                padding: 20px;
            }
            
            .activity {
                margin: 15px 0;
                padding: 15px;
                border-left: 3px solid #10b981;
                background: #f0fdf4;
                border-radius: 0 6px 6px 0;
            }
            
            .activity-header {
                display: flex;
                justify-content: space-between;
                align-items: start;
                margin-bottom: 8px;
            }
            
            .activity-title {
                font-weight: bold;
                color: #1f2937;
            }
            
            .activity-cost {
                color: #059669;
                font-weight: bold;
            }
            
            .activity-details {
                font-size: 14px;
                color: #666;
                margin-top: 5px;
            }
            
            .activity-time-location {
                display: flex;
                gap: 20px;
                margin-top: 8px;
                font-size: 12px;
                color: #666;
            }
            
            .terms-section {
                margin-top: 40px;
                padding: 20px;
                background: #f8fafc;
                border-radius: 8px;
                font-size: 12px;
                color: #666;
            }
            
            .terms-section h4 {
                color: #374151;
                margin-bottom: 10px;
            }
            
            .terms-section ul {
                margin: 10px 0;
                padding-left: 20px;
            }
            
            .footer {
                margin-top: 40px;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
                text-align: center;
                color: #666;
                font-size: 12px;
            }
            
            .print-button {
                position: fixed;
                top: 20px;
                right: 20px;
                background: #2563eb;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 6px;
                cursor: pointer;
                font-weight: bold;
            }
            
            .print-button:hover {
                background: #1d4ed8;
            }
        </style>
    </head>
    <body>
        <button class="print-button no-print" onclick="window.print()">🖨️ Print PDF</button>
        
        <!-- Header -->
        <div class="header">
            <div class="agency-info">
                <div class="agency-details">
                    <h1>${agentInfo.agencyName}</h1>
                    <p><strong>Travel Specialist:</strong> ${agentInfo.agentName}</p>
                    <p><strong>Created:</strong> ${createdDate}</p>
                </div>
                <div class="contact-info">
                    <p>📧 ${agentInfo.email}</p>
                    ${agentInfo.phone ? `<p>📞 ${agentInfo.phone}</p>` : ''}
                </div>
            </div>
        </div>

        <!-- Customer Information -->
        ${customer ? `
        <div class="customer-section">
            <h3>👤 Prepared for: ${customer.name}</h3>
            <p><strong>Email:</strong> ${customer.email}</p>
            <p><strong>Location:</strong> ${customer.location}</p>
            <p><strong>Preferences:</strong> ${customer.preferences.join(', ')}</p>
        </div>
        ` : ''}

        <!-- Itinerary Title -->
        <div class="itinerary-title">
            <h2>🌍 ${travelPlan.destination} Travel Itinerary</h2>
            <p>${travelPlan.duration} Day Adventure</p>
        </div>

        <!-- Trip Summary -->
        <div class="trip-summary">
            <div class="summary-item">
                <div class="value">${travelPlan.duration}</div>
                <div class="label">Days</div>
            </div>
            <div class="summary-item">
                <div class="value">${dayItineraries.length}</div>
                <div class="label">Activities</div>
            </div>
            ${includePricing ? `
            <div class="summary-item">
                <div class="value">$${totalCost.toFixed(0)}</div>
                <div class="label">Total Cost</div>
            </div>
            ` : ''}
            <div class="summary-item">
                <div class="value">${travelPlan.destination}</div>
                <div class="label">Destination</div>
            </div>
        </div>

        <!-- Daily Itinerary -->
        ${dayItineraries.map(day => `
        <div class="day-section">
            <div class="day-header">
                <span>📅 Day ${day.day} - ${day.date}</span>
                ${includePricing ? `<span>$${day.totalCost.toFixed(0)}</span>` : ''}
            </div>
            <div class="day-content">
                ${day.items.map(item => `
                <div class="activity">
                    <div class="activity-header">
                        <div class="activity-title">${this.getActivityIcon(item.type)} ${item.title}</div>
                        ${includePricing ? `<div class="activity-cost">${item.cost}</div>` : ''}
                    </div>
                    <div class="activity-details">${item.description}</div>
                    <div class="activity-time-location">
                        <span>🕐 ${item.time}</span>
                        <span>📍 ${item.location}</span>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
        `).join('')}

        ${includeTerms ? `
        <!-- Terms & Conditions -->
        <div class="terms-section">
            <h4>📋 Important Information & Terms</h4>
            <ul>
                <li>All prices are subject to availability and may change without notice</li>
                <li>A deposit may be required to secure your booking</li>
                <li>Cancellation policies vary by supplier and will be provided upon booking</li>
                <li>Travel insurance is recommended for all international trips</li>
                <li>Valid passport required for international travel</li>
                <li>Weather conditions may affect outdoor activities</li>
                <li>Local taxes and fees may apply and are not included unless specified</li>
            </ul>
            
            <p><strong>Booking Process:</strong></p>
            <p>To proceed with this itinerary, please contact ${agentInfo.agentName} at ${agentInfo.email} or ${agentInfo.phone || 'via phone'}. 
            We'll handle all bookings, confirmations, and ensure your trip goes smoothly.</p>
        </div>
        ` : ''}

        <!-- Footer -->
        <div class="footer">
            <p>This itinerary was prepared by <strong>${agentInfo.agencyName}</strong></p>
            <p>© ${new Date().getFullYear()} ${agentInfo.agencyName}. All rights reserved.</p>
            <p>For questions or modifications, contact ${agentInfo.agentName} at ${agentInfo.email}</p>
        </div>
    </body>
    </html>
    `
  }

  private getActivityIcon(type: string): string {
    switch (type) {
      case 'flight': return '✈️'
      case 'hotel': return '🏨'
      case 'activity': return '🎯'
      case 'restaurant': return '🍽️'
      default: return '📍'
    }
  }

  // Generate and download PDF
  async generatePDF(options: PDFExportOptions): Promise<void> {
    const htmlContent = this.generatePrintableHTML(options)
    
    // Create a new window with the content
    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      throw new Error('Popup blocked. Please allow popups and try again.')
    }
    
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    
    // Focus the window and trigger print
    printWindow.focus()
    
    // Small delay to ensure content is loaded before printing
    setTimeout(() => {
      printWindow.print()
    }, 250)
  }

  // Generate shareable HTML version
  generateShareableHTML(options: PDFExportOptions): string {
    const baseHTML = this.generatePrintableHTML(options)
    
    // Add responsive CSS for web viewing
    const webHTML = baseHTML.replace(
      '</style>',
      `
      @media screen and (max-width: 768px) {
        body { padding: 10px; }
        .agency-info { flex-direction: column; gap: 15px; }
        .contact-info { text-align: left; }
        .trip-summary { flex-direction: column; gap: 10px; }
        .activity-header { flex-direction: column; align-items: start; gap: 5px; }
        .activity-time-location { flex-direction: column; gap: 5px; }
      }
      
      .share-actions {
        position: fixed;
        bottom: 20px;
        right: 20px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      
      .share-button {
        background: #2563eb;
        color: white;
        border: none;
        padding: 12px 16px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }
      
      .share-button:hover {
        background: #1d4ed8;
      }
      </style>`
    )
    
    // Add share buttons
    return webHTML.replace(
      '<button class="print-button no-print" onclick="window.print()">🖨️ Print PDF</button>',
      `
      <div class="share-actions no-print">
        <button class="share-button" onclick="window.print()">🖨️ Download PDF</button>
        <button class="share-button" onclick="navigator.share ? navigator.share({title: document.title, url: window.location.href}) : navigator.clipboard.writeText(window.location.href)">📤 Share</button>
      </div>
      `
    )
  }
}

// Export singleton instance
export const pdfExportService = new PDFExportService()
export default pdfExportService