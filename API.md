# API Documentation

Base URL: `http://localhost:8080`

## 1. Bütün qeydləri gətirir

GET `/api/notes`

Cavab (200 OK)
```json
[
  {
    "_id": "6a7df6d0728c5476856573c1",
    "title": "Şagirdlərin siyahısı",
    "content": "Namazlı Zəhra,Əliyeva Ləman",
    "color": "#ffffff",
    "isPinned": false,
    "createdAt": "2026-08-13T16:54:40.730Z",
    "updatedAt": "2026-08-13T16:54:40.730Z"
  }
]
```

## 2. Tək bir qeydin detallarını gətirir

GET `/api/notes/:id`

Cavab (200 OK) 

Xəta (404)
```json
{ "message": "Qeyd tapılmadı" }
```

## 3. Yeni qeyd yaradır

POST `/api/notes`

Body
```json
{
  "title": "Şagirdlərin siyahısı",
  "content": "Namazlı Zəhra,Əliyeva Ləman"
}
```

Cavab (201 Created) — yaradılan qeyd, `_id`, `color`, `isPinned`, `createdAt`, `updatedAt` ilə birlikdə.

Xəta (400) — `title` və ya `content` yoxdursa:
```json
{ "message": "Note validation failed: title: Path `title` is required." }
```

## 4. Qeydi yenilə (PUT)

PUT `/api/notes/:id`

Body (sadəcə istənilən sahə)
```json
{ "isPinned": true }
```

Cavab (200 OK) — yenilənmiş qeyd.
Xəta (404) — ID tapılmasa.

## 5. Qeydi silir

DELETE `/api/notes/:id`

Cavab (200 OK)
```json
{ "message": "Qeyd uğurla silindi" }
```

Xəta (404) — ID tapılmasa.

## Status Kodları
200 OK — Uğurlu oxuma/yeniləmə/silmə.
201 Created — Yeni qeyd uğurla yaradıldı.
400 Bad Request — Məlumatlar əskikdir (məsələn: title və ya content göndərilməyib).
404 Not Found — Daxil edilən ID-yə uyğun qeyd MongoDB-də tapılmadı.
500 Internal Server Error — Bazaya qoşulma xətası və ya server xətası
