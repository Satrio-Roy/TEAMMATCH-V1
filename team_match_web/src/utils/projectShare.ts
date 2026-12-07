import type { Project } from '../types';

export function buildProjectShareUrl(projectId: string, origin?: string): string {
  const base = origin || (typeof window !== 'undefined' ? window.location.origin : 'https://teamfinder.web.id');
  return `${base}/?activeTab=discovery&project=${encodeURIComponent(projectId)}`;
}

export function buildProjectShareMessage(project: Project, ownerName?: string, origin?: string): string {
  const remaining = Math.max(0, project.memberSlots - project.filledSlots);
  const slotInfo = remaining > 0
    ? `Sisa ${remaining} dari ${project.memberSlots} slot`
    : 'Kuota penuh';
  const skills = project.requiredSkills.length > 0
    ? project.requiredSkills.join(', ')
    : 'Terbuka untuk berbagai keahlian';
  const shareUrl = buildProjectShareUrl(project.id, origin);

  const lines = [
    `Lowongan Proyek TeamMatch: ${project.title}`,
    `Kategori: ${project.category} (${slotInfo})`,
    `Keahlian dibutuhkan: ${skills}`,
    `Batas pendaftaran: ${project.deadline || 'Fleksibel'}`,
  ];

  if (ownerName) {
    lines.push(`Inisiator: ${ownerName}`);
  }

  lines.push(`Lihat detail & ajukan bergabung: ${shareUrl}`);
  return lines.join('\n');
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback ke textarea di bawah
    }
  }

  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}
