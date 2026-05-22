# UI Guardrail: Tegas + Semangat (No Blob / No Gradient)

Checklist sebelum merge:

- Tidak pakai `gradient`, `bg-linear`, `radial-gradient`.
- Tidak pakai dekorasi `blur-3xl` untuk blob.
- Shape dekoratif pakai bar diagonal / blok siku / garis tebal.
- Card dan tombol landing pakai radius medium (`rounded-md` sampai `rounded-2xl`), bukan pill.
- Kontras teks tetap terbaca di semua section.

Quick scan command:

```powershell
rg -n "gradient|bg-linear|radial-gradient|blur-3xl|from-|via-|to-" components/sections components/cards components/layout app/globals.css app/catalog/page.tsx
```
