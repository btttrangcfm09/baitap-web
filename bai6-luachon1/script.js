document.addEventListener('DOMContentLoaded', function () {


    // Lấy các phần tử cần thiết từ DOM
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    const addProductBtn = document.getElementById('addProductBtn');
    const addProductForm = document.getElementById('addProductForm');
    const productList = document.getElementById('product-list');
    const cancelBtn = document.getElementById('cancelBtn');
    const errorMsg = document.getElementById('errorMsg');

    // Biến toàn cục để lưu trữ danh sách sản phẩm
    let products = [];

    // quản lý dữ liệu sản phẩm với LocalStorage
    // Hàm lưu mảng products vào LocalStorage
    function saveProductsToLocalStorage() {
        localStorage.setItem('products', JSON.stringify(products));
    }

    // danh sách sản phẩm ra màn hình từ mảng `products`
    function renderProducts() {
        productList.innerHTML = '';
        // Duyệt mảng products và tạo phần tử DOM cho mỗi sản phẩm
        products.forEach(product => {
            const newItem = document.createElement('article');
            newItem.className = 'product-item';
            const imageUrl = product.image || 'https://via.placeholder.com/200x200.png?text=No+Image';
            newItem.innerHTML = `
                <h4 class="product-name">${product.name}</h4>
                <p>${product.desc}</p>
                <p>${Number(product.price).toLocaleString('vi-VN')} VND</p>
                <img src="${imageUrl}" alt="${product.name}" width="200">
            `;
            productList.appendChild(newItem); // Thêm sản phẩm vào danh sách
        });
    }

    // Dữ liệu sẵn có    
    function loadProducts() {
        const storedProducts = localStorage.getItem('products');
        if (storedProducts) {
            // Nếu có dữ liệu trong localStorage
            products = JSON.parse(storedProducts);
        } else {
            // Nếu không có
            products = [
                {
                    name: 'Dưa hấu sạch',
                    price: 200000,
                    desc: 'Dưa hấu sạch, được trồng và chăm sóc theo tiêu chuẩn an toàn.',
                    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxFS6wg-7syWcTphmciSL53VNKOQ4dnnlBEw&s'
                },
                {
                    name: 'Cà chua hữu cơ',
                    price: 150000,
                    desc: 'Cà chua hữu cơ tươi ngon, giàu dinh dưỡng, không sử dụng thuốc trừ sâu.',
                    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAMAAzAMBEQACEQEDEQH/xAAbAAEAAQUBAAAAAAAAAAAAAAAABAEDBQYHAv/EADgQAAEEAQIEBAQEBQMFAAAAAAEAAgMEEQUhBhIxQRMiUWEUI3GBBzJCYjORocHRFVKxFiVD4fD/xAAaAQEAAgMBAAAAAAAAAAAAAAAAAgMBBAUG/8QALREBAAICAgEEAgIBAgcAAAAAAAECAxEEIRIFEzFBIlEyYaFxkRQVIzNCUoH/2gAMAwEAAhEDEQA/AO4oCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgoThA5h6oHMPVBE1LUaumwCa3KGNc9sbBjLnuccAAdzkoJMbuZoJBae4PUIPWQgqgICAgICAgICAgICAgICAgICAgZQYfiDiCposBdKeeU/ljb1JVd8la/K7HhteN/TmusfiBq5kb4td9etJ+uHfkH7lp2zWv/ABl1Yw4uJFbcjHOpRtS1yzRq17zLpsQyv5edsp22yP7qunn9yz6hkrOOtsEahDF+5qF+rfM8tj4d3PBk8wid6j3UrXvSOpa/CrTlcjeSIiI+m1UeO7lA/wDdAHwN3c9wwQPqs4+VeJ1aG/yvS8HhN6z4s9wtxb/1ZqVh+lRlulVmgOlkbh0sh7AegW9W3k859tuHQKYqgICAgICAgICAgICChOEHiWeKIZle1g9zhYmYj5ZrW1p1EIh1nTg7lNuLP1UPdp+18cTP/wCspMFqCw3mgkbIP2nKnFon4U2pak6tGl3Oyyij371fT6r7NuQRxNG5Pf2A7n2WNjW+IOJpKNfliYI5njIY4+Zg9/f2VGbN4dQ3uFxoyz5X+HOLduS9Y55Zg6QuJHM7crnz527l18nN4uCYisT1/SHdgjwY5beHemViMcx2083rNclZr7e4n9yw2vQfF12VoZ4IomkOcS7qR3wtjHGp3LixbVZiOoR6usxaR4cbCZ3gAOmZkZ+yzMTbcwd7iasvrdyvfoR29QYOQ7NaHn+ahSs77XZORmydWt1+mwcAa03TpopK+1GQ8jmD+qljval+3WiuPlcTVK6mHaGPDmNc05DhkH1C6LiT09ICAgICAgICAgICChOEGqcR8Wx0XOr0iHzDYu6gLUzcmK9Q7HC9LnN+WT4aPa1S5dkcZZ3vcfUrn2zWtPcvRY+LjxRqsIxim5ebzbeqr1K3dfhSvqVulMHwTOjcD1aVZTJas9Sqy8emWurRtuul8ct8GMX2tLwMOLDgn3wt2nL/AG4Gf0n8pmkrWiahFxPxLPfvyNZTouxp1OTHmdjzTEdz2Hp1+mxXJW0uLManxn5adxTdluatPJnYuOPQLm5d3u9hx7U4/H7601uMC3ZzUI5mnBtSDIZ7N91Z/wBuO3Jy+56pk8qxqsfbLM4W0KxG6aS9alnA355sZP2UoyddLI9Nx0nUxMtVi0+G3dfWhhcHtcQcuJwPVLZbQpr6ZE3mbdQydXRH1nsax7TJn8hYBgdzlR8rWjtZ/wAsx0nzi3ULlllW2zw5A1xAHlO6xkm1IiYVem4sXKyXreO1zR7sOnSR0vBAY4l0YDshx9vf2Sv5fk3b0/4bWOsa3/l2zgvUWajojORxc6FxjId1bjsV0cU7q4GfXuTpsCsUiAgICAgICAgIKHog17jDWv8ATaLo4yfGeMbdgtbkZfCNQ6Pp3F97JEz8Q5PNK98jnvdklcme+3sKxERqE3TXMa4F3ZZrHavJM61DY2yVpKxBaOi2Y8dOdaLxZqWqlkUzuXp2VFtOjSZmGs67NOaxkg6t6464U8WvLtrc6kzx71j7XNDmMEpkitO5DyvMjj+TbdXZNxaNPMca2D2clcvz9I+uazNqdsMrgshaPO4/q+ilERSPKV+OuX1HJ4/UDb7WReEzYALW7nuXp60rjrFa/ELTbr2ElryPukVkvM66XqXiNnfZrvxJ3DhjKt8duTl53tT45q9f1O1yXUrcUrnTHBk6k9/ZR7buC+DPX8O4QqrhA6UN5snf1U8keVIcrgWrg51sfxtSy98kYMQJkY8Ob/NRxTqXR9ViI43l+p/y65+E1l0moXmA+R1eNzhn9YJG/vjC3eP104HqEROXzr9unLZaAgICAgICAgICCh2CDlfG902Lkh5tg4gfZcvkW3Z6v02nhjhqD5PMd1qusC2WBZY09jVZAMZWfKUZxxKFcueKck7qKcViGPmdzRkA7rMSxeNwws8U0lfwaZkc5jvMzI3C6GO8T3LxHL484c0xoiD60TYnlrWD8wc/J/ksWjynctjFNcURfHf8v0PkjwC3Li4ZJ6Y/+6/dQmruYc18lIt8QvQTVvKXGSJ4O/RzT9uqxNUcl80b63H+UqXx7bs15GWMdmPwR9tliNw58zxr9ZIms/3CJbF+nCJbMUjYS7GXt2yrYiL9NK9Iwz5YMn+yzU1Fkk7A5nKehw0kFZtTUKtZZye5Hc/Pw2Y6e+OBooNaZXD+LJ0b/wC1rVtWs7l05x8znz+UeNW4/h/qFfhuOQTte+Z/8Q/7ie+VZj5Faztfn9LvNIrWXQ6HFumXCG+IY3ns5bdeRSzl5fTs+L6Zxj2vaHMcHNPQg7FXRLQmNTqXtZBAQEBAQEBBasnlryEdQ0rE/CVI3aHGOJHl1iTPquRl+XseNGqw12R2CVU3kZ8vugjul36pplZfKd91mKm1GvJO5TTEysWIPmeKx2MjBx2Ctx5JiNNHk8SmaPzhCcDEHMwD35u5V/l5ObXg3wWmKW1Eo46fRJbmOsUrFY+lyFj5XhjAS49AFiZiFkRuWzUdFEIb8RG0yEZ83Za1rzvpsezSY1MbTJ9NE0Irt5izIPKSSFH3Lb6Qx8TDSfLxhk6WgPqxNdHBknuAmrT3K3zxx0mNpWOjoyB64WPCYZ92n1KliiY4S53VZijHvRM6Yp9kxyfmIIWU5jbbeDuLJadhta08uhc7G56Law55rPjLj+ocGt6+Vfl1Rjg9oc05B3BXR28zqY6l6QEBAQEBAQW7DeaB7fVpWJ+EqTq0OM8RsxZkB9SuRk/k9fxbbrDV5wqm9tDk6LMG0V53UtG1slZY2eJhNC2+dZiqVlmGvJdtw14BmSaRrGD1JOArq/OmtntFa+UpXEWjT6Pqc1OaMsfGccv91OY8Z1LTx3i9IvH296XCa+HNOJO7u4WrlvudOnx8XjXcs7DJ+p7y4/VVLLRG+mQr3mxEEAEhZjpXaNxplYOJXR4B6ehVkZGrbixMr0vErXsPlH2Cl7jFeLphb+tGVuAo+cLq4dMDLPmTcqK/Wl2pZ5ZmuHYqW0L9xLvPCFz4zRYS4kuZ5SurindYeM5lPDLLNqxqiAgICAgIKHog5ZxvQdBekJ6O8w+i5uemrPTen5vPHENIsN8xC1nWhAlacHHVIhLf08QaTduu+VHgHu5S3pmdR8pzeEbxA+a0e3Is7V+7T9od3hnU67HOawStb/t2P8ki0M+dWvvy12HDBGxBVqE23Db/AMLKBvcaUPJlkBdM89thgf1IV2Gv5bcz1HLrDb+3WvxL0bT7nD1nUbMANmmzxIpWjcEdj6hX5qxNduPwMl4zVpE9S4dXeXZJXItD3HxCX42AmlTz4/vhNMKGw7scppmJefiT3TTO3h02U0xMrLn7qUQxterH5g+qkqtPTt34bSZ0+SP0wV0eP/F5b1KP+ptuS2HNEBAQEBAQUKDA8WaUdQ04vjYDNGMjbqO4VOfH51bvBz+1k1PxLkd6tiQgDzLmTGnqMV/LqEjTNGLnCWZvk9SFXtba1adfbKmxBWaGRM5d+uP7rMblRNZt3Mla6ZZHDlI5Dg+6zrROONMpDG6YgMjLj6KFmva0VZKzwpoj9PmsXdOgfYkjcHOaMO39/VS85rH9uTObJfNFKTqGv6bp9LRzI/S2yVXPbyue15JPtusxlvHzLp+356843p7usuXqktee9M+CUcrmOecOCs9y8x8rK1w1tExTUw0nVuHJqQ8aocxj9J3UZq6ePNFupYFs5yQ7Y9wmk7R+lzmyNk0qeXOTTO3jm3TRs5k0bURjadQZzStJCzCnLOnavw4Zy05ndtl0OPHTzPqM7u3NbDnCAgICAgICDy/og5xxJUpS6/IKzOXkHzcDYuXK5OvPVXp/TpyUwRa338MFqOptrkRMHKDsD6KmIb9Mfl+U9sZNXEzjLDLM8EfMfLhvOfbPZZtHTNbfUxr/AEZXSY5TKI44AGcoGRvhR8jNFYruZb3o8DI2+cjPqVXbJp5/k5LWnpd1SzG2uWNeMKFYm07R42O3l5S029MJpWV6TyJHO8zwwkMH/C2q1jTrUiaxuyC8Tw2ZY/Elsui3c3kDfvsVKtNwnFqzG9a2k4FiqQeuMgqE7hOu62c34ihFXVZMYw/zbKcdw3Yt0hxyHosaRlfKI7eS1DamEZ2uMasMMzo8PPKB3ypRDWzW1DuPB9X4bR4iRgybrp4o1V5fl38srOqxrCAgICAgICC1ZkEUEkh6MaXH7BYmdRtKtfK0Vj7cvMh+Flnk5nPlcXH6lcee+3ror+cVj4jpgpKr7U5lkPI7qMnoFiIbXlWsahOrVW7NdI13cklZ1tV56mZiGboNYPyYx+0dViYiGplmftO8SQZ5QRhRmImGv4Qx+oXxGw8+5A6LMVbOLDE9tcbaldIXu5wOrjkgNVOSbfUun7cRGka1YElyaeo8Rycpy52fOMdvdW4K2iO2rPURv4ZmgyRtRuPOGsHM7+uFKVVvGbOf8YSNfqw5ezcKdPhtz+MRDGQpKO0tuCFhlXAKByIyuRMycIxLcOEtMfavQxBv53Y/yrsVfKXN5mXxpMu2QRNhiZEwYaxoAXRiNQ8zM7na6ssCAgICAgICCNqUZmoWYh1fE5v8wsW7rKzFbxyVn+4cvw+SvHjtjIXH+OnrpnVplYlhMhLTzfZZS8ohchrwNGXcxcN+qjvbFrWnplaMzXwF7GhrW7KO9tXLWYtETLxat+HETy9UhLHi8pYoMbZmAkdyh/RpO7vYK6I22JtNI6T7VVkdD4WpIdvzt58OOQpWxbjUNWclrW8rMBptS9bsTxOMboPFDnFu4Lh2CjETEeK6+Slaxb7bDqPh6XpjuYgEtyfb2Vduo7UYt5skS5nxTpF6n8FqFxnLHfjMkYI/Lg9D74IV0Y5rSJls/wDE0y5LVp/4sOzsorYlIadlFlcacIyusHMhtkKMHM8d/oiq9tfLsPAWhupVfjLDcSSD5YPUN9fuuhgx+Mbl5zncjzt4R8Q3BbDniAgICAgICAgoUHOdarnTdXmZj5cpL4+2x7LmZq+NtPUcTJ7+CJ+46RWDmOwG617L56RJoZC85JDcbqMdLq2jSsMkletFHCf4jiTnfZY0xMVyXmZ+oX7ILohzBSjSFOkKxAHMDGyAEHB23+uc7K/caIvqUWrStvcWh5haSQ95fzPdn0PZNpXtX5lmYZa2k144mOzyjodySozeIa84r5p7h50jSp+KtVElppbQruzJ+8j9Pv7qeLFOW3lPwr5fJpw8fhj/AJT/AIb5xDw/Q4g0p2n3o/l7GNzNnRu7Fq6VqRaNS87hz3xW86z245xB+F2u6U58mnAajXB2Mflkx7t/wtS/Hn6dzB6ljt1bpqk2n6lVOLGnW4z+6F3+FROK0N6vIxzHUqxVbsrg2OlZcfQRO/wseE/pP38cfMx/vDZNF4K4g1Llcyg+CM/rseQY/wCVOMF5auX1DBT73/o6bwtwFU0gssXpvjLQ3G2I2n2Hc+5W3jwRT5cfk+oZMseNeobmG4Oyvc9VAQEBAQEBAQEBBgOLdK/1ChzsGZYgSMdceyoz4/Ou3Q9O5Ps5dT8S51FYfXeWvOR6hcv46l6qaVvHSabTLEOBjKjqVPtzSe3iBjWEOleByjDWpBad/wAYSPiIZAGcwAHcqWkPbtHaII2RuMhc0ZJz6ptOPKelqTVIoYyyEebu5Y8v0nHH+7LmgaZZ4hulsWWwNPzZj+n2Hur8GCb9tXm86nHr4x8uqafSgoVWVqrAyNgwAO/uupWsVjUPK5L2yXm1/mUnCygcoQULGuHmAP1CCjY2NOWtA+gQ7esIGEFUBAQEBAQEBAQEBBQjPZBoPGPC8wL72msL2nd8TRuPcLSz8ffcO7wPUYrqmSf/AK0B1t8UnKXFru+dsLQvXT0VMkW7+VuS8c55ycdDlIrKcWrp5+PIOcnP1WJrJ5VWJdTPVz8fdIrKM2irZeF+EdU1wxzWmyVKJOS97eV8g/aP7lbeHjTPcuPzfU6Y/wAady61pmn1tMpx1KcQjijGAB39z7ro1jUaeayZLZLeVkxZQEBAQEBAQEBAQEBAQEBAQEBAwgpgIMHrPCuj6u4utVWtlP8A5I/K7+irtipb5hs4eblw/wAZavb/AAqpSEmrqNiL2c0OVM8Wv03qesZY+YR4vwmgD8z6tM5vo2MBYjiV+5Tt6zk+qtl0TgbQdJe2SOoJ529JZzzEfboFdXDWvw0M3Oz5f5T02fA9Fa1AADogqgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICD//Z'
                },
                {
                    name: 'Rau cải xanh',
                    price: 100000,
                    desc: 'Rau cải xanh tươi ngon, giàu vitamin và khoáng chất, an toàn cho sức khỏe.',
                    image: 'data:image/jpeg;base64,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'
                }
            ];
            // Lưu dữ liệu vào localStorage
            saveProductsToLocalStorage();
        }
    }

    // Hàm mở đóng form cho yêu cầu bài 6 - 1 
    // Hàm mở form
    function openForm() {
        addProductForm.classList.add('open');
        addProductForm.style.maxHeight = addProductForm.scrollHeight + "px";
        errorMsg.textContent = "";
    }

    // Hàm đóng form
    function closeForm() {
        addProductForm.classList.remove('open');
        addProductForm.style.maxHeight = null;
        addProductForm.reset();
        errorMsg.textContent = "";
    }

    // Hàm thực hiện việc lọc sản phẩm
    function filterProducts() {
        // Lấy giá trị từ ô nhập và chuyển thành chữ thường
        const searchTerm = searchInput.value.toLowerCase();
        
        // Lấy danh sách sản phẩm mỗi khi tìm kiếm để luôn bao gồm cả sản phẩm mới
        const allProductItems = document.querySelectorAll('.product-item');

        allProductItems.forEach(item => {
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
        if (addProductForm.classList.contains('open')) {
            closeForm();
        } else {
            openForm();
        }
    });

    // Hàm gắn sự kiện cho nút "Hủy" và sự kiện submit của form
    cancelBtn.addEventListener('click', closeForm);
    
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
            addProductForm.style.maxHeight = addProductForm.scrollHeight + "px"; // Đảm bảo form vẫn mở để hiển thị lỗi
            return;
        }
        if (isNaN(price) || Number(price) <= 0) {
            errorMsg.textContent = "Lỗi: Giá phải là một số lớn hơn 0!";
            addProductForm.style.maxHeight = addProductForm.scrollHeight + "px"; // Đảm bảo form vẫn mở để hiển thị lỗi
            return;
        }

        // Tạo phần tử sản phẩm mới 
        const newProduct = {
            name: name,
            price: Number(price),
            desc: desc,
            image: image ? image : 'https://via.placeholder.com/200x200.png?text=No+Image' // Dùng ảnh mặc định nếu người dùng không nhập link ảnh
        };

        // Thêm sản phẩm mới vào đầu mảng `products`
        products.unshift(newProduct);
        
        // Lưu mảng đã cập nhật vào LocalStorage
        saveProductsToLocalStorage();
        
        // Tải lại danh sách sản phẩm trên giao diện
        renderProducts();

        // Xóa nội dung trong form sau khi submit
        addProductForm.reset(); // Xóa dữ liệu đã nhập
        addProductForm.classList.add('hidden'); // Ẩn form
    });

    // Hàm khởi tạo ứng dụng
    function initializeApp() {
        loadProducts();
        renderProducts();
    }

    initializeApp(); // Chạy hàm khởi tạo
});
