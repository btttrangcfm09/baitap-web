document.addEventListener('DOMContentLoaded', function () {


    // Lấy các phần tử cần thiết từ DOM
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const productItems = document.querySelectorAll('.product-item');

    // Hàm thực hiện việc lọc sản phẩm
    function filterProducts() {
        // Lấy giá trị từ ô nhập và chuyển thành chữ thường
        const searchTerm = searchInput.value.toLowerCase();

        // Duyệt qua tất cả các sản phẩm
        productItems.forEach(function (item) {
            // Lấy tên sản phẩm (từ thẻ h4 có class 'product-name') và chuyển thành chữ thường
            const productName = item.querySelector('.product-name').textContent.toLowerCase();

            // Kiểm tra xem tên sản phẩm có chứa từ khóa tìm kiếm không
            if (productName.includes(searchTerm)) {
                // Nếu có, hiển thị sản phẩm
                item.style.display = '';
            } else {
                // Nếu không
                item.style.display = 'none';
            }
        });
    }

    // Gắn sự kiện cho nút "Tìm" và ô nhập liệu
    searchBtn.addEventListener('click', filterProducts);
    searchInput.addEventListener('keyup', filterProducts);

    // xử lý sự kiện nút "Thêm sản phẩm"
    const addProductBtn = document.getElementById('addProductBtn');
    const addProductForm = document.getElementById('addProductForm');

    // Gắn sự kiện click cho nút "Thêm sản phẩm"
    addProductBtn.addEventListener('click', function () {
        addProductForm.classList.toggle('hidden');
    });

    // Xử lý sự kiện submit cho form thêm sản phẩm
    addProductForm.addEventListener('submit', function (event) {
        event.preventDefault(); 
        
        // Lấy thông tin từ các ô input
        const name = document.getElementById('productName').value;
        const desc = document.getElementById('productDesc').value;
        const price = document.getElementById('productPrice').value;
        const image = document.getElementById('productImage').value;

        // Thông báo cho người dùng
        alert(`Đã thêm sản phẩm (giả lập):\nTên: ${name}\nMô tả: ${desc}\nGiá: ${price}\nHình ảnh: ${image}`);

        // Xóa nội dung trong form sau khi submit
        addProductForm.reset(); // Xóa dữ liệu đã nhập
        addProductForm.classList.add('hidden'); // Ẩn form
    });
});
