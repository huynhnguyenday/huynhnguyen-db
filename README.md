# Contact Form App

Ứng dụng quản lý thông tin liên hệ được xây dựng với Next.js, TypeScript và Tailwind CSS.

## Tính năng

- ✅ Form nhập thông tin liên hệ (Họ tên, SĐT, Email, Lời nhắn)
- ✅ Hiển thị danh sách thông tin liên hệ từ MongoDB
- ✅ Click vào từng item để xem chi tiết lời nhắn
- ✅ Cập nhật trạng thái (Mới, Đã đọc, Đã trả lời)
- ✅ Validation form với thông báo lỗi
- ✅ Responsive design
- ✅ Loading states và error handling

## Cấu trúc dự án

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── ui/                # UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Textarea.tsx
│   └── ContactForm.tsx    # Main form component
├── lib/                   # Utilities và API
│   ├── api.ts            # API service
│   ├── env.ts            # Environment config
│   └── utils.ts          # Utility functions
└── types/                 # TypeScript types
    └── contact.ts        # Contact interfaces
```

## Cài đặt và chạy

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy development server:
```bash
npm run dev
```

3. Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

## Build cho production

```bash
npm run build
npm start
```

## API Endpoints

- `GET /api/contact` - Lấy danh sách contacts
- `POST /api/contact` - Tạo contact mới
- `GET /api/contact/:id` - Lấy contact theo ID
- `PATCH /api/contact/:id` - Cập nhật status

## Công nghệ sử dụng

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons
- **clsx & tailwind-merge** - Conditional classes

## Backend Configuration

Backend API được cấu hình tại `src/lib/env.ts`:
- API Base URL: `https://huynhnguyen-be-production.up.railway.app`
- Database: MongoDB Atlas