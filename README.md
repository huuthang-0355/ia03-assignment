# 🧮 Ứng dụng React - Máy tính tổng

Một dự án React đơn giản cho phép người dùng nhập hai số và hiển thị tổng của chúng một cách tự động.
Dự án này minh họa cách sử dụng React Hooks (`useState`), các thành phần được kiểm soát (controlled components), và xử lý sự kiện cơ bản.

---

## ✨ Tính năng

-   **Nhập liệu:** Hai ô nhập liệu để người dùng cung cấp số thứ nhất và số thứ hai.
-   **Tính toán:** Một nút "Calculate Sum" (Tính tổng) để thực hiện phép cộng.
-   **Hiển thị kết quả:** Hiển thị tổng của hai số sau khi tính toán.
-   **Xử lý lỗi:** Hiển thị thông báo lỗi nếu người dùng để trống ô nhập hoặc nhập giá trị không phải là số.
-   **Nút Xóa:** Một nút "Clear" (🔄️) để đặt lại các ô nhập liệu và kết quả về trạng thái ban đầu.

---

## 📖 Mô tả Hàm và Thành phần

Tài liệu này mô tả các hàm và thành phần React chính được sử dụng trong dự án `sum-app`.

## 📁 `SumCalculator.jsx`

Đây là thành phần (component) chính của ứng dụng, chịu trách nhiệm cho hầu hết logic và giao diện người dùng.

### `SumCalculator()`

Thành phần chức năng (functional component) này khởi tạo các trạng thái và hiển thị biểu mẫu (form) tính toán.

**Trạng thái (State) sử dụng:**

-   `const [firstNum, setFirstNum] = useState("");`
    -   **Mô tả:** Lưu trữ giá trị của ô nhập liệu "Number 1".
-   `const [secondNum, setSecondNum] = useState("");`
    -   **Mô tả:** Lưu trữ giá trị của ô nhập liệu "Number 2".
-   `const [result, setResult] = useState(null);`
    -   **Mô tả:** Lưu trữ kết quả của phép tính tổng. Khởi tạo là `null` để dễ dàng hiển thị có điều kiện.
-   `const [isError, setIsError] = useState(false);`
    -   **Mô tả:** Một cờ (flag) boolean để theo dõi trạng thái lỗi ( `true` nếu có lỗi, `false` nếu không).

### `handleClick(e)`

Hàm này được kích hoạt khi người dùng nhấn vào nút **"Calculate Sum"**.

-   **Tham số:** `e` (Event) - Đối tượng sự kiện. `e.preventDefault()` được gọi để ngăn trình duyệt thực hiện hành vi gửi biểu mẫu (form submit) mặc định.
-   **Logic hoạt động:**
    1.  Kiểm tra xem `firstNum` hoặc `secondNum` có rỗng không.
    2.  Nếu một trong hai rỗng, đặt `isError` thành `true` và kết thúc hàm.
    3.  Kiểm tra xem `firstNum` hoặc `secondNum` có phải là giá trị "Không phải là Số" ( `isNaN` ) hay không.
    4.  Nếu một trong hai không phải là số, đặt `isError` thành `true` và kết thúc hàm.
    5.  Nếu tất cả kiểm tra đều thành công:
        -   Đặt `isError` thành `false`.
        -   Tính tổng bằng cách chuyển cả hai giá trị sang `Number()` và cập nhật trạng thái `result`.

### `handleClear(e)`

Hàm này được kích hoạt khi người dùng nhấn vào nút "Clear" (biểu tượng 🔄️).

-   **Tham số:** `e` (Event) - Đối tượng sự kiện. `e.preventDefault()` được gọi để ngăn các hành vi mặc định.
-   **Logic hoạt động:**
    1.  Đặt `firstNum` về chuỗi rỗng (`""`).
    2.  Đặt `secondNum` về chuỗi rỗng (`""`).
    3.  Đặt `result` về chuỗi rỗng (`""`).
    4.  Đặt `isError` về `false` để ẩn mọi thông báo lỗi.

---

## 📁 `ErrorPopup.jsx`

Đây là một thành phần giao diện người dùng đơn giản, có thể tái sử dụng.

### `ErrorPopup({ message })`

Thành phần này chỉ có một nhiệm vụ là hiển thị một thông báo lỗi.

-   **Props (Thuộc tính):**
    -   `message` (string): Chuỗi văn bản chứa thông báo lỗi. Thành phần sẽ hiển thị bất kỳ thông báo nào được truyền vào qua prop này.
-   **Hiển thị:**
    -   Thành phần này được hiển thị trong `SumCalculator.jsx` bằng cách sử dụng **hiển thị có điều kiện** (conditional rendering):
        ```jsx
        {
            isError && (
                <ErrorPopup message="Please enter valid numbers in both fields" />
            );
        }
        ```
    -   Nó chỉ xuất hiện trên màn hình khi trạng thái `isError` là `true`.

---

## 🧱 Bảng Tiêu chí Đánh giá

Bảng này mô tả các tiêu chí để đánh giá dự án "Máy tính tổng".

| Tiêu chí                       | Mô tả                                                                                                                              | Expected point |
| :----------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- | :------------: |
| **Chức năng Giao diện (UI)**   | Các ô nhập, nút bấm ("Calculate Sum") và khu vực hiển thị kết quả hoạt động chính xác.                                             |     30/30      |
| **Quản lý Trạng thái (State)** | Sử dụng hook `useState` và cấu trúc thành phần (component) React chính xác để quản lý dữ liệu.                                     |     25/25      |
| **Xử lý lỗi (Validation)**     | Ứng dụng xử lý các trường hợp nhập liệu không hợp lệ (ví dụ: để trống, nhập chữ) một cách mượt mà, hiển thị thông báo lỗi rõ ràng. |     15/15      |
| **Chất lượng Code**            | Code có cấu trúc tốt, dễ đọc, tuân thủ các quy ước của React và có bình luận (comments) giải thích các phần logic quan trọng.      |     20/20      |
| **Triển khai (Hosting)**       | Ứng dụng được triển khai công khai và có thể truy cập được qua một liên kết (URL) (ví dụ: Vercel, Netlify, GitHub Pages).          |     10/10      |
| **TỔNG CỘNG**                  |                                                                                                                                    |    **100**     |
