# Trường Phái Quản Trị Định Lượng — Cây Tri Thức 3D

Ứng dụng web thuyết trình tương tác 3D bằng tiếng Việt về **Quản trị Định lượng (Quantitative Management)** — Chương 2: Lịch sử phát triển lý thuyết quản trị.

## Tính năng chính
- **Cây Tri Thức 3D (Three.js):** 5 nhánh cây tương ứng 5 nội dung trọng tâm, hiệu ứng parallax theo chuột, hạt ánh sáng và tán lá `InstancedMesh`, chuyển cảnh bay camera mượt mà (GSAP).
- **15 Slide thuyết trình chuẩn máy chiếu:** Toàn màn hình `100vw x 100vh` không cuộn dọc, cỡ chữ lớn (`H1 >= 42px`, `Body >= 24px`), nút `A-` / `A+`, thanh dot bên phải, điều hướng phím `←` / `→` và `Esc`.
- **Tương tác chuyên sâu:** Timeline ngang, Lightbox phóng to ảnh, thẻ nghiêng 3D, thẻ Polaroid kèm Modal chi tiết, và biểu đồ Phân tích hòa vốn ($Q^*$) kéo trượt trực tiếp.

## Cách chạy trên máy
- **Không cần Node.js:** Mở `chay_app.bat` (dùng Python HTTP server tại `http://localhost:4173`).
- **Với Node.js / Vite:** Chạy `npm install && npm run dev`.
