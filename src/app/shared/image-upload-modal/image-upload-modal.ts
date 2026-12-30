import { Component, effect, input, model, output, signal } from '@angular/core';

@Component({
  selector: 'app-image-upload-modal',
  standalone: true,
  templateUrl: './image-upload-modal.html',
  styleUrl: './image-upload-modal.scss',
})
export class ImageUploadModal {
  readonly isOpen = model<boolean>(false);
  readonly maxSizeMb = input<number>(2);
  readonly uploaded = output<File>();

  readonly selectedFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly isDragging = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  constructor() {
    effect((onCleanup) => {
      const file = this.selectedFile();
      if (!file) {
        this.previewUrl.set(null);
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      this.previewUrl.set(objectUrl);

      onCleanup(() => {
        URL.revokeObjectURL(objectUrl);
      });
    });
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);

    const file = event.dataTransfer?.files[0];
    if (file) {
      this.handleFile(file);
    }
  }

  onFileInput(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    if (file) {
      this.handleFile(file);
    }
  }

  clearSelection(): void {
    this.selectedFile.set(null);
    this.error.set(null);
  }

  confirm(): void {
    const file = this.selectedFile();
    if (!file) return;

    this.uploaded.emit(file);
    this.close();
  }

  close(): void {
    this.isOpen.set(false);
    this.isDragging.set(false);
    this.clearSelection();
  }

  private handleFile(file: File): void {
    this.error.set(null);

    if (!file.type.startsWith('image/')) {
      this.error.set('Solo se permiten archivos de imagen.');
      return;
    }

    const maxBytes = this.maxSizeMb() * 1024 * 1024;
    if (file.size > maxBytes) {
      this.error.set(`La imagen supera el límite de ${this.maxSizeMb()} MB.`);
      return;
    }

    this.selectedFile.set(file);
  }
}
