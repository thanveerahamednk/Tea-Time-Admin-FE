import React, { useEffect, useId, useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { FormButton, FormFieldShell } from './FormControls';

interface FormPhotoUploadProps { value: string; onChange: (value: string) => void; label?: string; onBusyChange?: (busy: boolean) => void }

export const FormPhotoUpload = ({ value, onChange, label = 'Photo', onBusyChange }: FormPhotoUploadProps) => {
  const id = useId();
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const requestRef = useRef(0);
  useEffect(() => { onBusyChange?.(reading); }, [reading, onBusyChange]);
  const readFile = async (file?: File) => {
    if (!file) return;
    const request = ++requestRef.current;
    setError('');
    setReading(false);
    if (!['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) { setError('Choose a JPEG, PNG, or GIF image.'); return; }
    if (file.size > 2 * 1024 * 1024) { setError('Photo must be 2 MB or smaller.'); return; }
    setReading(true);
    try {
      const data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const image = new Image();
      image.src = data;
      await image.decode();
      if (request === requestRef.current) onChange(data);
    } catch { if (request === requestRef.current) setError('This image could not be read. Choose another photo.'); }
    finally { if (request === requestRef.current) setReading(false); }
  };
  return <FormFieldShell id={id} label={label} error={error}>
    <label className={`erp-form-upload${dragging ? ' is-dragging' : ''}`} htmlFor={id}
      onDragOver={event => { event.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)} onDrop={event => {
        event.preventDefault(); setDragging(false); void readFile(event.dataTransfer.files[0]);
      }}>
      <input id={id} type="file" accept="image/jpeg,image/png,image/gif" className="erp-form-visually-hidden"
        aria-label={label} aria-describedby={error ? `${id}-error` : `${id}-hint`} aria-invalid={Boolean(error)}
        onChange={event => { void readFile(event.target.files?.[0]); event.target.value = ''; }} />
      {value ? <img src={value} alt="Employee photo preview" /> : <UploadCloud size={32} strokeWidth={1.5} aria-hidden="true" />}
      <span>{reading ? 'Reading photo…' : value ? 'Click or drop to replace photo' : 'Drag & drop photo here'}</span>
      {!value && <small>or click to select</small>}
      <small id={`${id}-hint`}>JPEG, PNG, GIF · Max 2 MB</small>
    </label>
    {value && <FormButton variant="quiet" onClick={() => { ++requestRef.current; setReading(false); setError(''); onChange(''); }}>Remove photo</FormButton>}
  </FormFieldShell>;
};
