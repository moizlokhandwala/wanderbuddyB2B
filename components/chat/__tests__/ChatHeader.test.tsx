import { render, screen, fireEvent } from '@testing-library/react'
import ChatHeader from '../ChatHeader'

describe('ChatHeader', () => {
  const mockOnBack = jest.fn()
  const mockOnSearchClick = jest.fn()
  const mockOnExportClick = jest.fn()
  const mockOnMobilePanelToggle = jest.fn()

  beforeEach(() => {
    render(
      <ChatHeader
        onBack={mockOnBack}
        onSearchClick={mockOnSearchClick}
        onExportClick={mockOnExportClick}
        onMobilePanelToggle={mockOnMobilePanelToggle}
      />
    )
  })

  it('renders the chat title', () => {
    expect(screen.getByText('WanderBuddy Chat')).toBeInTheDocument()
    expect(screen.getByText('Plan your perfect trip')).toBeInTheDocument()
  })

  it('calls onBack when the back button is clicked', () => {
    fireEvent.click(screen.getByRole('button', { name: /back/i }))
    expect(mockOnBack).toHaveBeenCalledTimes(1)
  })

  it('calls onSearchClick when the search button is clicked', () => {
    fireEvent.click(screen.getByTitle('Search messages (Ctrl+K)'))
    expect(mockOnSearchClick).toHaveBeenCalledTimes(1)
  })

  it('calls onExportClick when the export button is clicked', () => {
    fireEvent.click(screen.getByTitle('Export chat data'))
    expect(mockOnExportClick).toHaveBeenCalledTimes(1)
  })

  it('calls onMobilePanelToggle when the menu button is clicked', () => {
    fireEvent.click(screen.getByRole('button', { name: /menu/i }))
    expect(mockOnMobilePanelToggle).toHaveBeenCalledTimes(1)
  })
})
