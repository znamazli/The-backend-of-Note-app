# Notes App — Backend

Qeyd yaratmaq,dəyişmək,silmək,yaradılmış qeydlərə baxmaq üçün app-in backend hissəsidir.

## Texnologiyalar

Node.js,Express,MongoDB,Mongoose

## Lokalda çalışdırma addımları


1. Repo-nu klonla sonra qovluğa qovluğa keç

2. Kitabxanaları yüklə: 
```bash
npm install
```

3. Root qovluqda `.env` faylı yarat, `.env.example`-ə uyğun yaz:

PORT=8080
MONGO_URI=öz_mongodb_connection_string_in

4. Server-i node server.js istifade edərək işə sal.

Server `http://localhost:8080` adresinde işə düşəcək.

## API 

Bütün endpoint-lər üçün [API.md](./API.md) -ə bax.
