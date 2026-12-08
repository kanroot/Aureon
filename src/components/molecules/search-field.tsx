import React from 'react'
import { Icon } from '../atoms/icon'

interface SearchFieldProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSearch?: (value: string) => void
  disabled?: boolean
  label?: string
  className?: string
}

export const SearchField: React.FC<SearchFieldProps> = ({
  placeholder = 'Buscar…',
  value,
  onChange,
  onSearch,
  disabled = false,
  label = 'Buscar',
  className,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value
    onChange?.(nextValue)
    onSearch?.(nextValue)
  }

  return (
    <div
      className={['md-search', className || ''].filter(Boolean).join(' ')}
      role="search"
    >
      <Icon name="search" />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={handleChange}
      />
    </div>
  )
}
