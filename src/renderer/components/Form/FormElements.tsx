import styled from 'styled-components';

export const FormGroup = styled.div`
  margin-bottom: 20px;
`;

export const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px 14px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #8ba888;
    box-shadow: 0 0 0 3px rgba(139, 168, 136, 0.15);
  }

  &:disabled {
    background-color: #f0f3f0;
    cursor: not-allowed;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 10px 14px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-family: inherit;
  resize: vertical;
  min-height: 100px;
  
  &:focus {
    outline: none;
    border-color: #8ba888;
    box-shadow: 0 0 0 3px rgba(139, 168, 136, 0.15);
  }

  &:disabled {
    background-color: #f0f3f0;
    cursor: not-allowed;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 10px 14px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  transition: all 0.2s ease;
  background-color: white;
  
  &:focus {
    outline: none;
    border-color: #8ba888;
    box-shadow: 0 0 0 3px rgba(139, 168, 136, 0.15);
  }

  &:disabled {
    background-color: #f0f3f0;
    cursor: not-allowed;
  }
`;

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
`;

export const FormActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 32px;
`;

export const ErrorMessage = styled.div`
  color: #e07856;
  font-size: 14px;
  margin-top: 8px;
`;

