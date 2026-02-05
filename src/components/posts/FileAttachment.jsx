import { useState } from "react";

export default function FileAttachment({ onFileSelect }) {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      {fileName && <p>Arquivo selecionado: {fileName}</p>}
    </div>
  );
}
