import { DataKompetensi } from "./SkemaZod"
import { useForm } from "react-hook-form"

function App() {
  const { register, handleSubmit} = useForm<DataKompetensi>()

  const onSubmit = (data: DataKompetensi) => {
    console.log(data)
    document.getElementById("data")!.innerHTML = `
      <p className="font-semibold">Nama: ${data.nama}</p>
      <p className="font-semibold">NIS: ${data.nis}</p>
      <p className="font-semibold">Umur: ${data.umur}</p>
      <p className="font-semibold">Kelamin: ${data.kelamin}</p>
      <p className="font-semibold">Bidang: ${data.bidang}</p>
    `
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <input {...register("nama")} placeholder="Nama" className="border border-gray-300 rounded-md p-2" />
        <input {...register("nis")} placeholder="NIS" className="border border-gray-300 rounded-md p-2" />
        <input {...register("umur")} placeholder="Umur" className="border border-gray-300 rounded-md p-2" />
        <select {...register("kelamin")} className="border border-gray-300 rounded-md p-2">
          <option value="Laki-laki">Laki-laki</option>
          <option value="Perempuan">Perempuan</option>
        </select>
        <select {...register("bidang")} className="border border-gray-300 rounded-md p-2">
          <option value="Frontend Web">Frontend Web</option>
          <option value="Backend API">Backend API</option>
          <option value="UI/UX design">UI/UX design</option>
        </select>
        <fieldset>
          <h1 className="text-lg font-bold">Tools</h1>
          <label>
            <input type="checkbox" {...register("tools")} className="mr-2" />
            VScode
          </label>
          <label>
            <input type="checkbox" {...register("tools")} className="mr-2" />
            Git / Github
          </label>
          <label>
            <input type="checkbox" {...register("tools")} />
            Figma
          </label>
          <label>
            <input type="checkbox" {...register("tools")} />
            Postman
          </label>
        </fieldset>
        <label>
          <input type="checkbox" {...register("persetujuan")} />
          Saya setuju dengan persyaratan
        </label>
        <button type="submit" className="bg-blue-500 text-white rounded-md p-2">
          Kirim
        </button>
        <div className="mt-4">
          <h1 className="text-lg font-bold">Data yang dikirim:</h1>
          <div id="data"></div>
        </div>
      </form>
    </div>
  )
}

export default App