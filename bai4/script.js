document.addEventListener('DOMContentLoaded', function () {

    
    // Lấy các phần tử cần thiết từ DOM
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    const addProductBtn = document.getElementById('addProductBtn');
    const addProductForm = document.getElementById('addProductForm');
    const productList = document.getElementById('product-list');
    const cancelBtn = document.getElementById('cancelBtn');
    const errorMsg = document.getElementById('errorMsg');

    // Hàm thực hiện việc lọc sản phẩm
    function filterProducts() {
        // Lấy giá trị từ ô nhập và chuyển thành chữ thường
        const searchTerm = searchInput.value.toLowerCase();
        
        // Lấy danh sách sản phẩm mỗi khi tìm kiếm để luôn bao gồm cả sản phẩm mới
        const allProductItems = document.querySelectorAll('.product-item');

        allProductItems.forEach(function (item) {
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


    // Gắn sự kiện click cho nút "Thêm sản phẩm"
    addProductBtn.addEventListener('click', function () {
        addProductForm.classList.toggle('hidden');
    });


    // Xử lý sự kiện submit cho form thêm sản phẩm
    addProductForm.addEventListener('submit', function (event) {
        event.preventDefault();

        // Lấy thông tin từ các ô input
        const name = document.getElementById('newName').value.trim();
        const price = document.getElementById('newPrice').value.trim();
        const desc = document.getElementById('newDesc').value.trim();
        const image = document.getElementById('newImage').value.trim();

        // Thực hiện kiểm tra hợp lệ (Validate)
        if (name === '' || price === '') {
            errorMsg.textContent = "Lỗi: Tên sản phẩm và giá không được để trống!";
            return; 
        }
        if (isNaN(price) || Number(price) <= 0) {
            errorMsg.textContent = "Lỗi: Giá phải là một số lớn hơn 0!";
            return;
        }

        // Nếu dữ liệu hợp lệ, xóa thông báo lỗi
        errorMsg.textContent = "";

        // Tạo phần tử sản phẩm mới 
        const newItem = document.createElement('article');
        newItem.className = 'product-item'; 

        // Dùng ảnh mặc định nếu người dùng không nhập link ảnh
        const imageUrl = image ? image : 'https://via.placeholder.com/200x200.png?text=No+Image';

        newItem.innerHTML = `
            <h4 class="product-name">${name}</h4>
            <p>${desc}</p>
            <p>${Number(price).toLocaleString('vi-VN')} VND</p>
            <img src="${imageUrl}" alt="${name}" width="200">
        `;

        // Chèn sản phẩm mới vào đầu danh sách
        productList.prepend(newItem);
        alert(`Đã thêm sản phẩm (giả lập):\nTên: ${name}\nMô tả: ${desc}\nGiá: ${price}\nHình ảnh: ${image}`);
        
        // Xóa nội dung trong form sau khi submit
        addProductForm.reset(); // Xóa dữ liệu đã nhập
        addProductForm.classList.add('hidden'); // Ẩn form
    });

    // Xử lý nút "Hủy"
    cancelBtn.addEventListener('click', function() {
        errorMsg.textContent = ""; // Xóa thông báo lỗi
        
        // Xóa nội dung trong form sau khi submit
        addProductForm.reset(); // Xóa dữ liệu đã nhập
        addProductForm.classList.add('hidden'); // Ẩn form
    });
});
