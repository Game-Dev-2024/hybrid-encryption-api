**Hybrid Encryption API developed with NestJS.**

**Installation**
```text
npm install
```
**Run Application**
```text
npm run  start:dev
```

## Swagger

After starting the application:

```text
http://localhost:3000/api-docs
```


---

## API Endpoints

### Encrypt Data

```http
POST /get-encrypt-data
```

Request

```json
{
  "payload": "Hello World"
}
```

Response

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "data1": "encrypted-aes-key",
    "data2": {
      "iv": "generated-iv",
      "data": "encrypted-payload"
    }
  }
}
```

---

### Decrypt Data

```http
POST /get-decrypt-data
```

Request

```json
{
  "data1": "encrypted-aes-key",
  "data2": {
    "iv": "generated-iv",
    "data": "encrypted-payload"
  }
}
```

Response

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "payload": "Hello World"
  }
}
```
---
## Testing

Run Unit Tests

```bash
npm run test
```

Run E2E Tests

```bash
npm run test:e2e
```
