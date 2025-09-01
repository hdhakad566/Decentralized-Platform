// MediaManagement.tsx
import React from 'react';
import { useDropzone } from 'react-dropzone';
import styled from '@emotion/styled';

const DropzoneArea = styled.div`
  border: 2px dashed #ffffff;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  margin-bottom: 20px;
  color: #fff;
  background-color: #1e2329;
`;

const MediaFileList = styled.div`
  margin-top: 20px;
`;

const MediaManagement = () => {
  const [files, setFiles] = React.useState<any[]>([]);

  const onDrop = (acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  };

  const { getRootProps, getInputProps } = useDropzone({
  onDrop,
  accept: {
    'image/*': [],
    'video/*': [],
  },
});

  return (
    <div>
      <DropzoneArea {...getRootProps()}>
        <input {...getInputProps()} />
        <p>Drag & Drop Images or Videos Here</p>
      </DropzoneArea>
      <MediaFileList>
        {files.map((file, index) => (
          <p key={index}>{file.name}</p>
        ))}
      </MediaFileList>
    </div>
  );
};

export default MediaManagement;
