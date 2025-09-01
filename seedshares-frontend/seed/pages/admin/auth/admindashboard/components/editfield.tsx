// EditableField.tsx
import React from 'react';
import styled from '@emotion/styled';

const EditableField = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`;

const TextField = styled.textarea`
  background-color: #1e2329;
  color: #fff;
  padding: 10px;
  border-radius: 5px;
  border: none;
  resize: none;
`;

interface EditableFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const EditableFieldComponent: React.FC<EditableFieldProps> = ({ value, onChange }) => (
  <EditableField>
    <label htmlFor="pricing">Price:</label>
    <TextField id="pricing" value={value} onChange={onChange} />
  </EditableField>
);

export default EditableFieldComponent;
