import { z } from "zod";
const skemaZod = z.object({
  nama: z.string().min(3, "Nama harus memiliki minimal 3 karakter").max(100),
  nis: z.number().min(100, "NIS harus lebih besar dari 100"),
  umur: z.number().min(15, "Umur minimal 15").max(20, "Umur maksimal 20"),
  kelamin: z.enum(["Laki-laki", "Perempuan"], {
    message: "Silakan pilih jenis kelamin",
  }),
  bidang: z.enum(["Frontend Web", "Backend API", "UI/UX design"], {
    message: "Silakan pilih bidang yang sesuai",
  }),
  tools: z.array(z.boolean()).refine((tools) => tools.some((tool) => tool === true), {
    message: "Anda harus memilih minimal satu tools",
  }),
  persetujuan: z.boolean().refine((value) => value === true, {
    message: "Anda harus menyetujui persyaratan",
  }),
});
export type DataKompetensi = z.infer<typeof skemaZod>;