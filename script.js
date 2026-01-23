let editIndex = null;
const tambahData = document.getElementById("add");
const inputField = document.querySelector("#input");
const closeBtn = document.getElementById("closeBtn")
const save = document.getElementById("simpan");
const jml = document.getElementById("jmlMhs");
const display = document.getElementById("displayOutput");
const filter = document.getElementById("filter");

// kolom inputan
const namaInput = document.getElementById("nama");
const jenisKelamin = document.getElementById("jenis-kelamin");
const alamat = document.getElementById("alamat");
const tglLahir = document.getElementById("tgl-lahir");
const prodi = document.getElementById("prodi");
const search = document.getElementById("search");


// tempat data mahasiswa disimpan
const mahasiswa = [
];

let nomor = 0;

// fungsi display element
function displayElement(){
    display.innerHTML = "";

    // filter mahasiswa berdasarkan jenis kelamin
    let filteredMhs = filter.value == "semua" ? mahasiswa : mahasiswa.filter(data => data.jenisKelamin == filter.value);

    // filter mahasiswa berdasarkan nama
    const keyword = search.value.toLowerCase();
    filteredMhs = filteredMhs.filter(data => data.nama.toLowerCase().includes(keyword));

    if(filteredMhs.length == 0){
        jml.innerHTML = 0;
        return display.innerHTML = `<tr><td colspan = "6" class="text-center italic p-2">Tidak ada data mahasiswa untuk ditampilkan</td></tr>`
    }

    filteredMhs.forEach((mhs, index)=>{
        const indexMhs = mahasiswa.indexOf(mhs);
        const trBaru = document.createElement("tr");
        trBaru.innerHTML += `
                <td class="border border-black p-2">${index + 1}</td>
                <td class="border border-black p-2">${mhs.nama}</td>
                <td class="border border-black p-2">${mhs.jenisKelamin}</td>
                <td class="border border-black p-2">${mhs.alamat}</td>
                <td class="border border-black p-2">${mhs.tglLahir}</td>
                <td class="border border-black p-2">${mhs.prodi}</td>
                <td class="border border-black p-2"><span class="flex flex-rows place-content-evenly m-auto gap-4 edit">
                <button class="bg-sky-500 px-3 py-1 rounded-full text-white font-xs hover:bg-sky-700 btn-edit" data-index="${indexMhs}">Edit</button><button class="bg-red-500 px-3 py-1 rounded-full text-white font-xs hover:bg-red-700 btn-delete" data-index="${indexMhs}" data-nama="${mhs.nama}">Hapus</button></span></td>
            `
            display.appendChild(trBaru);
    })
    jml.textContent = filteredMhs.length;
    return display;
}


// fungsi untuk menghapus data mahasiswa
function hapusMhs(index,nama){
    if(confirm(`Hapus ${nama} dari daftar mahasiswa?`)){
        mahasiswa.splice(index,1);
        displayElement();
    }
}


// event listener

displayElement();
filter.addEventListener("change",()=>{
    displayElement();
})


tambahData.addEventListener("click", ()=>{
    inputField.classList.remove("invisible");
})

closeBtn.addEventListener("click",()=>{
    inputField.classList.add("invisible");
    editIndex = null;
    save.textContent = "Simpan";

    namaInput.value = "";
    alamat.value = "";
    tglLahir.value = "";
    prodi.value = ""
})

save.addEventListener("click",()=>{
    if(!namaInput.value) return alert(`Nama tidak boleh kosong!!!`);
    const dataBaru = {
        nama : namaInput.value,
        jenisKelamin : jenisKelamin.value,
        alamat : alamat.value,
        tglLahir : tglLahir.value,
        prodi : prodi.value
    };

    if(editIndex !== null){
        mahasiswa[editIndex] = dataBaru;
        alert("Data berhasil diperbarui");
        editIndex = null;
        save.textContent = "Simpan";
    } else{
        mahasiswa.push(dataBaru);
        alert("Data berhasil ditambahkan");
    }

    displayElement();
    inputField.classList.add("invisible");
    namaInput.value = "";
    alamat.value = "";
    tglLahir.value = "";
    prodi.value = ""
})

display.addEventListener("click", (e)=>{
    if(e.target.classList.contains("btn-delete")){
        const index = e.target.dataset.index;
        const nama = e.target.dataset.nama;

        hapusMhs(index, nama);
    }

    if(e.target.classList.contains("btn-edit")){
        const index = e.target.dataset.index;
        const data = mahasiswa[index];

        namaInput.value = data.nama;
        jenisKelamin.value = data.jenisKelamin;
        alamat.value = data.alamat;
        tglLahir.value = data.tglLahir;
        prodi.value = data.prodi;

        editIndex = index;

        inputField.classList.remove("invisible");
        save.textContent = "Perbarui Data";
    }
})

search.addEventListener("input", ()=>{
    displayElement();
})