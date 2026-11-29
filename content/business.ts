import { site } from '../lib/site.ts';

export const headline: string = "Riverside Rovers";
export const introduction: string = "Claret, sky and the river. Football and netball for everyone from 5 to 75.";
export const publicEmail: string = "hello@next-club-sports.jamstacks.net";
export const publicPhone: string = "+61 7 3555 0142";

export const isDemoClub = true;

const wordmark = site.name.replace(/\s+sports club$/i, '');
const initials = (wordmark.match(/[\p{L}\p{N}]+/gu) ?? []).slice(0, 2)
  .map(word => [...word][0]).join('').toUpperCase();

export const business = {
  name: site.name,
  description: site.description || introduction,
  wordmark,
  initials,
  email: publicEmail,
  phone: publicPhone,
  telephone: publicPhone.replace(/[^+\d]/g, ''),
};
