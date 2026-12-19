# Database (MySQL / MariaDB, `depdev_rix`)

- `schema.sql` - tables, following `diagrams/fig_class_diagram.png`
- `seed.sql` - data generated from `frontend/src/data/`
- `generate-seed.mjs` - rewrites `seed.sql`: `node database/generate-seed.mjs`

Import (start MySQL in the XAMPP Control Panel first), from this folder:

    C:\xampp\mysql\bin\mysql.exe -uroot --default-character-set=utf8mb4 -e "source schema.sql"
    C:\xampp\mysql\bin\mysql.exe -uroot --default-character-set=utf8mb4 -e "source seed.sql"

Browse it at http://localhost/phpmyadmin (needs Apache and PHP).

Notes: account passwords are not imported; most seed data is sample data, apart from the RDP results matrix.
The website does not read from this database yet - that needs the API.
