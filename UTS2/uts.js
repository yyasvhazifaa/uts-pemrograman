document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('form-mahasiswa');
    const tableBody = document.getElementById('table-body');

    let dataMahasiswa = [
        {
            nama: 'yayagntng',
            nim: '2411102441165',
            semester: 3,
            prodi: 'TI',
            email: 'yya@gmail.com'
        },
        {
            nama: 'raskygntng',
            nim: '2411102441185',
            semester: 3,
            prodi: 'TI',
            email: 'rasky@gmail.com'
        }
    ];

    function renderTable() {
        tableBody.innerHTML = '';

        dataMahasiswa.forEach((mahasiswa, index) => {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${mahasiswa.nama}</td>
                <td>
                    Prodi: ${mahasiswa.prodi}
                    <span>Semester: ${mahasiswa.semester}</span>
                </td>
            `;

            tableBody.appendChild(row);
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        const nama = document.getElementById('nama').value;
        const nim = document.getElementById('nim').value;
        const semester = document.getElementById('semester').value;
        const prodi = document.getElementById('prodi').value;
        const email = document.getElementById('email').value;

        const mahasiswaBaru = {
            nama: nama,
            nim: nim,
            semester: parseInt(semester),
            prodi: prodi,
            email: email
        };

        console.log("Data baru ditambahkan:", mahasiswaBaru);

        dataMahasiswa.push(mahasiswaBaru);

        renderTable();

        form.reset();
    }

    form.addEventListener('submit', handleSubmit);

    renderTable();
});