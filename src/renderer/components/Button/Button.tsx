import styled from 'styled-components';

export const Button = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  ${props => {
    switch (props.variant) {
      case 'danger':
        return `
          background: #e07856;
          color: white;
          &:hover {
            background: #d6663f;
          }
        `;
      case 'secondary':
        return `
          background: #e8ebe7;
          color: #374151;
          &:hover {
            background: #dae0d6;
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #8ba888 0%, #92b4a7 100%);
          color: white;
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(139, 168, 136, 0.4);
          }
        `;
    }
  }}

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    background: #f0f3f0;
    color: #374151;
  }

  &:active {
    transform: scale(0.95);
  }
`;

