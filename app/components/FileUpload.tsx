'use client';
import { useCallback, useState } from 'react';
import { UploadedFile } from '@/app/types/form';

interface Props {
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
}

const ACCEPTED_TYPES = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'application/msword': ['.doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/vnd.ms-excel': ['.xls'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
};

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export default function FileUpload({ files, onFilesChange }: Props) {
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const processFiles = useCallback(async (fileList: FileList | File[]) => {
    const newErrors: string[] = [];
    const accepted = Array.from(fileList).filter((file) => {
      if (!Object.keys(ACCEPTED_TYPES).includes(file.type)) {
        newErrors.push(`${file.name}: סוג קובץ לא נתמך`);
        return false;
      }
      if (file.size > MAX_FILE_SIZE) {
        newErrors.push(`${file.name}: קובץ גדול מדי (מקסימום 10MB)`);
        return false;
      }
      return true;
    });

    // קוראים את כל הקבצים ומעדכנים פעם אחת, אחרת בבחירה של כמה קבצים נשמר רק אחד
    const added = await Promise.all(accepted.map((file) => new Promise<UploadedFile | null>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ name: file.name, size: file.size, type: file.type, dataUrl: reader.result as string });
      reader.onerror = () => {
        newErrors.push(`${file.name}: הקובץ לא נקרא. אפשר לנסות שוב`);
        resolve(null);
      };
      reader.readAsDataURL(file);
    })));

    setErrors(newErrors);
    const ready = added.filter((file) => file !== null);
    if (ready.length > 0) onFilesChange([...files, ...ready]);
  }, [files, onFilesChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    processFiles(e.dataTransfer.files);
  }, [processFiles]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(Array.from(e.target.files));
    e.target.value = ''; // מאפשר לבחור שוב את אותו קובץ
  };

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-4" dir="rtl">
      <label
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`drop ${dragging ? 'is-on' : ''}`}
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
        <span>גרור קבצים לכאן או לחץ לבחירה</span>
        <span className="small">PDF, JPG, PNG, DOCX, XLSX — עד 10MB לקובץ</span>
        <input
          type="file"
          multiple
          accept={Object.values(ACCEPTED_TYPES).flat().join(',')}
          onChange={handleChange}
          className="sr-only"
        />
      </label>

      {errors.length > 0 && (
        <div role="alert">
          {errors.map((err, i) => (
            <p key={i} className="err">{err}</p>
          ))}
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-2.5">
          <p className="field-label">קבצים שנבחרו ({files.length})</p>
          {files.map((file, index) => (
            <div key={index} className="card flex items-center gap-3 !py-2 !pl-2">
              <div className="flex-1 min-w-0">
                <p className="truncate" dir="auto">{file.name}</p>
                <p className="small" dir="ltr" style={{ textAlign: 'right' }}>{formatSize(file.size)}</p>
              </div>
              <button type="button" onClick={() => removeFile(index)} aria-label={`הסרת ${file.name}`} className="remove">
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
